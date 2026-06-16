function checkAuth(requiredRoles = []) {
  const token = sessionStorage.getItem('ld_token');
  const role  = sessionStorage.getItem('ld_role');
  if (!token) {
    window.location.href = 'login.html';
    return false;
  }
  if (requiredRoles.length && !requiredRoles.includes(role)) {
    window.location.href = 'dashboard.html';
    return false;
  }
  return true;
}

function getSession() {
  return {
    token:    sessionStorage.getItem('ld_token'),
    role:     sessionStorage.getItem('ld_role'),
    name:     sessionStorage.getItem('ld_name'),
    tenantId: sessionStorage.getItem('ld_tenant'),
  };
}

async function logout() {
  await API.logout();
  window.location.href = 'login.html';
}

function storeSession(data) {
  sessionStorage.setItem('ld_token',  data.token);
  sessionStorage.setItem('ld_role',   data.staff.role);
  sessionStorage.setItem('ld_name',   data.staff.name);
  sessionStorage.setItem('ld_tenant', data.staff.bid);
}
