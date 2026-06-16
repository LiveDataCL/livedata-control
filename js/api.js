const API = {
  base:   () => CONFIG.API_BASE,
  token:  () => sessionStorage.getItem('ld_token'),
  tenant: () => CONFIG.TENANT_SLUG,

  headers(auth = true) {
    const h = { 'Content-Type': 'application/json' };
    if (auth) h['Authorization'] = `Bearer ${this.token()}`;
    return h;
  },

  async getTenant() {
    const r = await fetch(
      `${this.base()}/api/v2/tenants/${this.tenant()}`,
      { headers: this.headers(false) }
    );
    return r.json();
  },

  async getTenantServices() {
    const r = await fetch(
      `${this.base()}/api/v2/tenants/${this.tenant()}/services`,
      { headers: this.headers(false) }
    );
    return r.json();
  },

  async login(bid, pin) {
    const r = await fetch(`${this.base()}/api/v2/auth/login`, {
      method: 'POST',
      headers: this.headers(false),
      body: JSON.stringify({ tenant_id: this.tenant(), bid, pin })
    });
    return r.json();
  },

  async logout() {
    try {
      await fetch(`${this.base()}/api/v2/auth/logout`, {
        method: 'POST', headers: this.headers()
      });
    } catch (_) {}
    sessionStorage.clear();
  },

  async getServices() {
    const r = await fetch(`${this.base()}/api/v2/services`, { headers: this.headers() });
    return r.json();
  },

  async createService(data) {
    const r = await fetch(`${this.base()}/api/v2/services`, {
      method: 'POST', headers: this.headers(), body: JSON.stringify(data)
    });
    return r.json();
  },

  async updateService(svc_id, data) {
    const r = await fetch(`${this.base()}/api/v2/services/${svc_id}`, {
      method: 'PATCH', headers: this.headers(), body: JSON.stringify(data)
    });
    return r.json();
  },

  async deleteService(svc_id) {
    const r = await fetch(`${this.base()}/api/v2/services/${svc_id}`, {
      method: 'DELETE', headers: this.headers()
    });
    return r.json();
  },

  async getStaff() {
    const r = await fetch(`${this.base()}/api/v2/staff`, { headers: this.headers() });
    return r.json();
  },

  async createStaff(data) {
    const r = await fetch(`${this.base()}/api/v2/staff`, {
      method: 'POST', headers: this.headers(), body: JSON.stringify(data)
    });
    return r.json();
  },

  async updateStaff(bid, data) {
    const r = await fetch(`${this.base()}/api/v2/staff/${bid}`, {
      method: 'PATCH', headers: this.headers(), body: JSON.stringify(data)
    });
    return r.json();
  },

  async getCommissions() {
    const r = await fetch(`${this.base()}/api/v2/commissions`, { headers: this.headers() });
    return r.json();
  },

  async updateCommission(method, staff_pct, business_pct) {
    const r = await fetch(`${this.base()}/api/v2/commissions/${method}`, {
      method: 'PATCH', headers: this.headers(),
      body: JSON.stringify({ staff_pct, business_pct })
    });
    return r.json();
  },

  async getConfig() {
    const r = await fetch(`${this.base()}/api/v2/config`, { headers: this.headers() });
    return r.json();
  },

  async health() {
    const r = await fetch(`${this.base()}/`);
    return r.json();
  }
};
