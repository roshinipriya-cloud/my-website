import http from 'http';

const BASE_URL = 'http://localhost:5000';

function request(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        let json;
        try {
          json = JSON.parse(data);
        } catch (e) {
          json = data;
        }
        resolve({ status: res.statusCode, headers: res.headers, body: json });
      });
    });

    req.on('error', (err) => reject(err));

    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting Full-Stack Portfolio Verification Test Suite...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, testName, detail = '') {
    if (condition) {
      console.log(`  ✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${testName} - ${detail}`);
      failed++;
    }
  }

  try {
    // Test 1: GET /api/portfolio
    console.log('--- Test Group 1: Public Portfolio Data ---');
    const getRes = await request('GET', '/api/portfolio');
    assert(getRes.status === 200, 'GET /api/portfolio returns 200 OK');
    assert(getRes.body?.data?.personal?.name === 'Elecombadu Roshinipriya', 'Portfolio name matches Elecombadu Roshinipriya');
    assert(getRes.body?.data?.education?.length === 3, 'Education contains all 3 entries');
    assert(getRes.body?.data?.skills?.length === 4, 'Skills contains 4 categories');
    assert(getRes.body?.data?.projects?.length === 2, 'Projects contains Book-a-Doctor and Price Scraper');
    assert(getRes.body?.data?.achievements?.length === 5, 'Achievements contains 5 certifications and hackathons');
    assert(getRes.body?.data?.strengths?.length === 8, 'Strengths contains 8 attributes');

    // Test 2: Contact message submission
    console.log('\n--- Test Group 2: Contact Form Endpoint ---');
    const contactRes = await request('POST', '/api/contact', {
      name: 'Test Recruiter',
      email: 'recruiter@example.com',
      message: 'Great portfolio!'
    });
    assert(contactRes.status === 200 && contactRes.body?.success, 'POST /api/contact submits message');

    // Test 3: Unauthorized mutation blocked
    console.log('\n--- Test Group 3: Security & Access Control ---');
    const unauthPut = await request('PUT', '/api/portfolio', { personal: { name: 'Hacker' } });
    assert(unauthPut.status === 401, 'Unauthorized PUT /api/portfolio is blocked with 401');

    // Test 4: Failed Login & Rate-Limiting / Lockout
    console.log('\n--- Test Group 4: Authentication & Lockout ---');
    const wrongLogin1 = await request('POST', '/api/auth/login', {
      username: 'test_bruteforce_user',
      password: 'WrongPassword123!'
    });
    assert(wrongLogin1.status === 401, 'Wrong password returns 401 Unauthorized');
    assert(wrongLogin1.body?.remainingAttempts !== undefined, 'Response informs remaining attempts');

    // Attempt brute-force to trigger temporary lockout
    let lastLockoutRes;
    for (let i = 0; i < 5; i++) {
      lastLockoutRes = await request('POST', '/api/auth/login', {
        username: 'test_bruteforce_user',
        password: 'WrongPasswordAgain!'
      });
    }
    assert(lastLockoutRes.status === 429, 'Repeated failed logins trigger 429 Too Many Requests (Lockout)');
    assert(lastLockoutRes.body?.locked === true, 'Lockout status returned as true');
    assert(lastLockoutRes.body?.retryAfterSeconds > 0, 'Retry-after timer provided');

    // Test 5: Successful Login
    console.log('\n--- Test Group 5: Owner Login & Admin Operations ---');
    const loginRes = await request('POST', '/api/auth/login', {
      username: 'roshinipriya',
      password: 'Roshini@2026'
    });
    assert(loginRes.status === 200 && loginRes.body?.token, 'Owner login with default credentials succeeds');
    const token = loginRes.body?.token;

    // Test 6: Verify Token
    const verifyRes = await request('GET', '/api/auth/verify', null, {
      Authorization: `Bearer ${token}`
    });
    assert(verifyRes.status === 200 && verifyRes.body?.user?.username === 'roshinipriya', 'GET /api/auth/verify validates token');

    // Test 7: Authorized Save / Update
    const currentData = getRes.body.data;
    const modifiedData = {
      ...currentData,
      personal: {
        ...currentData.personal,
        role: 'Computer Science undergraduate and MERN full stack intern (Updated)'
      }
    };
    const updateRes = await request('PUT', '/api/portfolio', modifiedData, {
      Authorization: `Bearer ${token}`
    });
    assert(updateRes.status === 200 && updateRes.body?.success, 'Authorized PUT /api/portfolio updates content');

    // Check that GET returns updated content
    const verifyUpdate = await request('GET', '/api/portfolio');
    assert(verifyUpdate.body?.data?.personal?.role?.includes('(Updated)'), 'GET /api/portfolio reflects saved updates');

    // Test 8: Export Backup
    const exportRes = await request('GET', '/api/portfolio/export', null, {
      Authorization: `Bearer ${token}`
    });
    assert(exportRes.status === 200 && exportRes.body?.personal, 'GET /api/portfolio/export exports full JSON backup');

    // Test 9: Reset to Default
    const resetRes = await request('POST', '/api/portfolio/reset', null, {
      Authorization: `Bearer ${token}`
    });
    assert(resetRes.status === 200 && resetRes.body?.success, 'POST /api/portfolio/reset restores default state');

    const verifyReset = await request('GET', '/api/portfolio');
    assert(verifyReset.body?.data?.personal?.role === 'Computer Science undergraduate and MERN full stack intern', 'Reset restores exact original role');

    // Test 10: Change Password & Re-login
    console.log('\n--- Test Group 6: Password Management & Logout ---');
    const changePassRes = await request('POST', '/api/auth/change-password', {
      currentPassword: 'Roshini@2026',
      newPassword: 'RoshiniNewSecret#2026'
    }, {
      Authorization: `Bearer ${token}`
    });
    assert(changePassRes.status === 200 && changePassRes.body?.success, 'POST /api/auth/change-password succeeds');

    // Test login with old password fails
    const oldLogin = await request('POST', '/api/auth/login', {
      username: 'roshinipriya',
      password: 'Roshini@2026'
    });
    assert(oldLogin.status === 401, 'Login with old password now fails');

    // Test login with new password succeeds
    const newLogin = await request('POST', '/api/auth/login', {
      username: 'roshinipriya',
      password: 'RoshiniNewSecret#2026'
    });
    assert(newLogin.status === 200 && newLogin.body?.token, 'Login with new password succeeds');

    // Restore original password for user convenience
    await request('POST', '/api/auth/change-password', {
      currentPassword: 'RoshiniNewSecret#2026',
      newPassword: 'Roshini@2026'
    }, {
      Authorization: `Bearer ${newLogin.body.token}`
    });

    // Test 11: Logout & Token Revocation
    const logoutRes = await request('POST', '/api/auth/logout', null, {
      Authorization: `Bearer ${newLogin.body.token}`
    });
    assert(logoutRes.status === 200 && logoutRes.body?.success, 'POST /api/auth/logout succeeds');

    // Check revoked token is rejected
    const testRevoked = await request('GET', '/api/auth/verify', null, {
      Authorization: `Bearer ${newLogin.body.token}`
    });
    assert(testRevoked.status === 401, 'Revoked token is rejected on subsequent calls');

  } catch (err) {
    console.error('Test execution failed with error:', err);
    failed++;
  }

  console.log(`\n========================================`);
  console.log(`🏁 Test Summary: ${passed} Passed, ${failed} Failed`);
  console.log(`========================================\n`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests();
