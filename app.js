/*=============================================
  财务会计系统 - 核心引擎
  版本: 1.0   日期: 2026-03
==============================================*/

// ── 标准科目表 ──────────────────────────────
const DEFAULT_ACCOUNTS = [
  // 资产类
  { code: '1001', name: '库存现金', type: '资产', dc: '借', parent: null },
  { code: '1002', name: '银行存款', type: '资产', dc: '借', parent: null },
  { code: '1012', name: '其他货币资金', type: '资产', dc: '借', parent: null },
  { code: '1101', name: '交易性金融资产', type: '资产', dc: '借', parent: null },
  { code: '1122', name: '应收票据', type: '资产', dc: '借', parent: null },
  { code: '1123', name: '应收账款', type: '资产', dc: '借', parent: null },
  { code: '1131', name: '应收股利', type: '资产', dc: '借', parent: null },
  { code: '1132', name: '应收利息', type: '资产', dc: '借', parent: null },
  { code: '1221', name: '其他应收款', type: '资产', dc: '借', parent: null },
  { code: '1401', name: '材料采购', type: '资产', dc: '借', parent: null },
  { code: '1402', name: '在途物资', type: '资产', dc: '借', parent: null },
  { code: '1403', name: '原材料', type: '资产', dc: '借', parent: null },
  { code: '1405', name: '库存商品', type: '资产', dc: '借', parent: null },
  { code: '1521', name: '持有至到期投资', type: '资产', dc: '借', parent: null },
  { code: '1601', name: '固定资产', type: '资产', dc: '借', parent: null },
  { code: '1602', name: '累计折旧', type: '资产', dc: '贷', parent: null },
  { code: '1701', name: '无形资产', type: '资产', dc: '借', parent: null },
  { code: '1801', name: '长期待摊费用', type: '资产', dc: '借', parent: null },
  // 负债类
  { code: '2001', name: '短期借款', type: '负债', dc: '贷', parent: null },
  { code: '2201', name: '应付票据', type: '负债', dc: '贷', parent: null },
  { code: '2202', name: '应付账款', type: '负债', dc: '贷', parent: null },
  { code: '2211', name: '应付职工薪酬', type: '负债', dc: '贷', parent: null },
  { code: '2221', name: '应交税费', type: '负债', dc: '贷', parent: null },
  { code: '2231', name: '应付利息', type: '负债', dc: '贷', parent: null },
  { code: '2241', name: '应付股利', type: '负债', dc: '贷', parent: null },
  { code: '2242', name: '其他应付款', type: '负债', dc: '贷', parent: null },
  { code: '2401', name: '递延收益', type: '负债', dc: '贷', parent: null },
  { code: '2501', name: '长期借款', type: '负债', dc: '贷', parent: null },
  { code: '2601', name: '应付债券', type: '负债', dc: '贷', parent: null },
  // 所有者权益
  { code: '4001', name: '实收资本', type: '权益', dc: '贷', parent: null },
  { code: '4002', name: '资本公积', type: '权益', dc: '贷', parent: null },
  { code: '4101', name: '盈余公积', type: '权益', dc: '贷', parent: null },
  { code: '4103', name: '本年利润', type: '权益', dc: '贷', parent: null },
  { code: '4104', name: '利润分配', type: '权益', dc: '贷', parent: null },
  // 收入类
  { code: '6001', name: '主营业务收入', type: '收入', dc: '贷', parent: null },
  { code: '6051', name: '其他业务收入', type: '收入', dc: '贷', parent: null },
  { code: '6111', name: '投资收益', type: '收入', dc: '贷', parent: null },
  { code: '6301', name: '营业外收入', type: '收入', dc: '贷', parent: null },
  // 费用类
  { code: '5001', name: '生产成本', type: '费用', dc: '借', parent: null },
  { code: '5101', name: '制造费用', type: '费用', dc: '借', parent: null },
  { code: '6401', name: '主营业务成本', type: '费用', dc: '借', parent: null },
  { code: '6402', name: '其他业务成本', type: '费用', dc: '借', parent: null },
  { code: '6403', name: '税金及附加', type: '费用', dc: '借', parent: null },
  { code: '6601', name: '销售费用', type: '费用', dc: '借', parent: null },
  { code: '6602', name: '管理费用', type: '费用', dc: '借', parent: null },
  { code: '6603', name: '研发费用', type: '费用', dc: '借', parent: null },
  { code: '6604', name: '财务费用', type: '费用', dc: '借', parent: null },
  { code: '6711', name: '资产减值损失', type: '费用', dc: '借', parent: null },
  { code: '6801', name: '营业外支出', type: '费用', dc: '借', parent: null },
];

// ── 数据存储 ──────────────────────────────
const DB = {
  accounts: [],
  vouchers: [],  // 凭证（每张凭证含多行分录）
  currentPeriod: '',

  save() {
    try {
      localStorage.setItem('fas_accounts', JSON.stringify(this.accounts));
      localStorage.setItem('fas_vouchers', JSON.stringify(this.vouchers));
      localStorage.setItem('fas_period', this.currentPeriod);
    } catch (e) { }
  },

  load() {
    try {
      const a = localStorage.getItem('fas_accounts');
      const v = localStorage.getItem('fas_vouchers');
      const p = localStorage.getItem('fas_period');
      this.accounts = a ? JSON.parse(a) : JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
      this.vouchers = v ? JSON.parse(v) : [];
      const now = new Date();
      this.currentPeriod = p || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    } catch (e) {
      this.accounts = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
      this.vouchers = [];
    }
  },

  nextVoucherNo(period) {
    const inPeriod = this.vouchers.filter(v => v.period === period);
    return String(inPeriod.length + 1).padStart(4, '0');
  },

  getAccount(code) {
    return this.accounts.find(a => a.code === code);
  },

  // 计算某科目在给定期间的借贷发生额和余额
  calcBalance(code, period) {
    let debit = 0, credit = 0;
    this.vouchers.filter(v => v.period === period && v.status !== 'void').forEach(v => {
      v.lines.forEach(l => {
        if (l.code === code) {
          debit += l.debit || 0;
          credit += l.credit || 0;
        }
      });
    });
    const acc = this.getAccount(code);
    const closing = acc ? (acc.dc === '借' ? debit - credit : credit - debit) : 0;
    return { debit, credit, closing };
  },

  // 期初余额 = 之前所有期间的累计
  calcOpenBalance(code, period) {
    let debit = 0, credit = 0;
    this.vouchers.filter(v => v.period < period && v.status !== 'void').forEach(v => {
      v.lines.forEach(l => {
        if (l.code === code) {
          debit += l.debit || 0;
          credit += l.credit || 0;
        }
      });
    });
    const acc = this.getAccount(code);
    return acc ? (acc.dc === '借' ? debit - credit : credit - debit) : 0;
  },

  // 获取所有期间列表
  getPeriods() {
    const s = new Set(this.vouchers.map(v => v.period));
    s.add(this.currentPeriod);
    return [...s].sort();
  }
};

// ── 工具函数 ──────────────────────────────
function fmt(n) {
  if (n === undefined || n === null || n === 0) return '—';
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtNum(n) {
  return (n || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function escHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function $(id) { return document.getElementById(id); }

// ── 导航 ──────────────────────────────────
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
  const pg = $(page);
  if (pg) pg.classList.add('active');
  const mi = document.querySelector(`.menu-item[data-page="${page}"]`);
  if (mi) mi.classList.add('active');

  const titles = {
    'page-home': '工作台', 'page-voucher': '凭证管理',
    'page-entry': '填制凭证', 'page-accounts': '科目管理',
    'page-balance': '科目余额表', 'page-trial': '试算平衡表',
    'page-bs': '资产负债表', 'page-pl': '利润表', 'page-ledger': '明细账'
  };
  $('breadcrumb-page').textContent = titles[page] || page;

  if (page === 'page-home') renderHome();
  else if (page === 'page-voucher') renderVoucherList();
  else if (page === 'page-accounts') renderAccounts();
  else if (page === 'page-balance') renderBalanceSheet();
  else if (page === 'page-trial') renderTrialBalance();
  else if (page === 'page-bs') renderBS();
  else if (page === 'page-pl') renderPL();
  else if (page === 'page-ledger') renderLedger();
}

// ── 主页工作台 ────────────────────────────
function renderHome() {
  const p = DB.currentPeriod;
  let totalDebit = 0, totalCredit = 0, vouchersCount = 0;
  DB.vouchers.filter(v => v.period === p && v.status !== 'void').forEach(v => {
    vouchersCount++;
    v.lines.forEach(l => { totalDebit += l.debit || 0; totalCredit += l.credit || 0; });
  });

  // 当期收入合计
  let revenue = 0, expense = 0;
  DB.vouchers.filter(v => v.period === p && v.status !== 'void').forEach(v => {
    v.lines.forEach(l => {
      const acc = DB.getAccount(l.code);
      if (!acc) return;
      if (acc.type === '收入') revenue += (l.credit || 0) - (l.debit || 0);
      if (acc.type === '费用') expense += (l.debit || 0) - (l.credit || 0);
    });
  });

  $('stat-vouchers').textContent = vouchersCount;
  $('stat-debit').textContent = fmtNum(totalDebit);
  $('stat-revenue').textContent = fmtNum(revenue);
  $('stat-profit').textContent = fmtNum(revenue - expense);
  const profitEl = $('stat-profit');
  profitEl.className = 'stat-value' + (revenue - expense < 0 ? ' negative' : '');

  // 最近凭证
  const recent = [...DB.vouchers].filter(v => v.period === p).reverse().slice(0, 5);
  const tbody = $('home-recent-tbody');
  if (recent.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted" style="padding:20px">当期暂无凭证</td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map(v => `
    <tr>
      <td><span class="tag tag-blue">记-${v.no}</span></td>
      <td>${escHtml(v.period)}</td>
      <td>${escHtml(v.summary || v.lines[0]?.summary || '—')}</td>
      <td class="num-cell">${fmtNum(v.lines.reduce((s, l) => s + (l.debit || 0), 0))}</td>
      <td><span class="tag ${v.status === 'void' ? 'tag-red' : 'tag-green'}">${v.status === 'void' ? '作废' : '正常'}</span></td>
    </tr>`).join('');
}

// ── 凭证列表 ──────────────────────────────
let voucherListPeriod = '';

function renderVoucherList() {
  voucherListPeriod = voucherListPeriod || DB.currentPeriod;
  $('vl-period').value = voucherListPeriod;
  const list = DB.vouchers.filter(v => v.period === voucherListPeriod);
  const tbody = $('voucher-list-tbody');
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">📄</div><p>当期暂无凭证，点击"填制凭证"新增</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(v => {
    const td = v.lines.reduce((s, l) => s + (l.debit || 0), 0);
    const mainSummary = v.lines[0]?.summary || '—';
    return `<tr>
      <td><span class="tag tag-blue">记-${v.no}</span></td>
      <td>${v.period}</td>
      <td>${v.date || ''}</td>
      <td>${escHtml(mainSummary)}</td>
      <td>${v.lines.length} 行</td>
      <td class="num-cell">${fmtNum(td)}</td>
      <td>
        <span class="tag ${v.status === 'void' ? 'tag-red' : 'tag-green'}">${v.status === 'void' ? '已作废' : '正常'}</span>
        <button class="btn btn-sm" style="margin-left:6px" onclick="viewVoucher('${v.id}')">查看</button>
        ${v.status !== 'void' ? `<button class="btn btn-sm btn-danger" style="margin-left:4px" onclick="voidVoucher('${v.id}')">作废</button>` : ''}
      </td>
    </tr>`;
  }).join('');
}

function voidVoucher(id) {
  if (!confirm('确认作废该凭证？')) return;
  const v = DB.vouchers.find(v => v.id === id);
  if (v) { v.status = 'void'; DB.save(); renderVoucherList(); }
}

function viewVoucher(id) {
  const v = DB.vouchers.find(x => x.id === id);
  if (!v) return;
  const linesHtml = v.lines.map(l => `
    <tr>
      <td>${escHtml(l.summary || '')}</td>
      <td>${l.code} ${escHtml(l.name || '')}</td>
      <td class="num-cell debit">${l.debit ? fmtNum(l.debit) : '—'}</td>
      <td class="num-cell credit">${l.credit ? fmtNum(l.credit) : '—'}</td>
    </tr>`).join('');
  const td = v.lines.reduce((s, l) => s + (l.debit || 0), 0);
  const tc = v.lines.reduce((s, l) => s + (l.credit || 0), 0);
  $('view-modal-content').innerHTML = `
    <div style="display:flex;gap:20px;margin-bottom:16px;font-size:13px;">
      <div><span class="text-muted">凭证字号：</span><strong>记-${v.no}</strong></div>
      <div><span class="text-muted">期间：</span><strong>${v.period}</strong></div>
      <div><span class="text-muted">日期：</span><strong>${v.date || '—'}</strong></div>
      <div><span class="text-muted">状态：</span><span class="tag ${v.status === 'void' ? 'tag-red' : 'tag-green'}">${v.status === 'void' ? '已作废' : '正常'}</span></div>
    </div>
    <div class="table-wrap">
    <table>
      <thead><tr><th>摘要</th><th>科目</th><th class="right">借方金额</th><th class="right">贷方金额</th></tr></thead>
      <tbody>${linesHtml}</tbody>
      <tfoot><tr class="total-row"><td colspan="2" style="text-align:right;font-weight:700">合计</td>
        <td class="num-cell">${fmtNum(td)}</td><td class="num-cell">${fmtNum(tc)}</td></tr></tfoot>
    </table></div>`;
  openModal('view-modal');
}

// ── 填制凭证 ──────────────────────────────
let entryLines = [];
let editingVoucherId = null;

function initEntry() {
  editingVoucherId = null;
  entryLines = [
    { summary: '', code: '', name: '', debit: null, credit: null },
    { summary: '', code: '', name: '', debit: null, credit: null },
  ];
  $('entry-period').value = DB.currentPeriod;
  $('entry-date').value = new Date().toISOString().slice(0, 10);
  $('entry-remark').value = '';
  renderEntryLines();
  updateEntryFooter();
}

function renderEntryLines() {
  const tbody = $('entry-tbody');
  const opts = DB.accounts.map(a => `<option value="${a.code}" data-name="${escHtml(a.name)}">${a.code} ${escHtml(a.name)}</option>`).join('');
  tbody.innerHTML = entryLines.map((l, i) => `
    <tr id="entry-row-${i}">
      <td class="editable-cell"><input type="text" value="${escHtml(l.summary)}" oninput="entryLines[${i}].summary=this.value" placeholder="摘要"></td>
      <td class="editable-cell">
        <select onchange="entryLineSelectAccount(${i},this.value,this.options[this.selectedIndex].dataset.name)">
          <option value="">-- 选择科目 --</option>${opts}
        </select>
      </td>
      <td class="editable-cell" id="entry-code-${i}" style="font-size:12px;padding:0 8px;color:#555">${l.code ? `${l.code} ${escHtml(l.name || '')}` : ''}</td>
      <td class="editable-cell num-cell"><input type="number" min="0" step="0.01" value="${l.debit || ''}" oninput="entryLines[${i}].debit=parseFloat(this.value)||null;entryLines[${i}].credit=null;updateEntryFooter()" placeholder="0.00" style="text-align:right"></td>
      <td class="editable-cell num-cell"><input type="number" min="0" step="0.01" value="${l.credit || ''}" oninput="entryLines[${i}].credit=parseFloat(this.value)||null;entryLines[${i}].debit=null;updateEntryFooter()" placeholder="0.00" style="text-align:right"></td>
      <td class="center"><button class="btn btn-sm btn-danger" onclick="removeEntryLine(${i})" ${entryLines.length <= 2 ? 'disabled' : ''}>✕</button></td>
    </tr>`).join('');
}

function entryLineSelectAccount(i, code, name) {
  entryLines[i].code = code;
  entryLines[i].name = name;
  const cell = $(`entry-code-${i}`);
  if (cell) cell.textContent = code ? `${code} ${name}` : '';
}

function removeEntryLine(i) {
  if (entryLines.length <= 2) return;
  entryLines.splice(i, 1);
  renderEntryLines();
  updateEntryFooter();
}

function addEntryLine() {
  entryLines.push({ summary: '', code: '', name: '', debit: null, credit: null });
  renderEntryLines();
}

function updateEntryFooter() {
  const td = entryLines.reduce((s, l) => s + (l.debit || 0), 0);
  const tc = entryLines.reduce((s, l) => s + (l.credit || 0), 0);
  $('footer-debit').textContent = fmtNum(td);
  $('footer-credit').textContent = fmtNum(tc);
  const bal = $('footer-balance');
  const balanced = Math.abs(td - tc) < 0.005 && td > 0;
  bal.className = 'balance-indicator ' + (balanced ? 'balanced' : 'unbalanced');
  bal.innerHTML = balanced ? '✔ 借贷平衡' : '✘ 借贷不平衡';
}

function saveVoucher() {
  const period = $('entry-period').value;
  const date = $('entry-date').value;
  if (!period) { alert('请选择期间'); return; }

  const lines = entryLines.filter(l => l.code && (l.debit || l.credit));
  if (lines.length < 2) { alert('至少需要2行有效分录'); return; }

  const td = lines.reduce((s, l) => s + (l.debit || 0), 0);
  const tc = lines.reduce((s, l) => s + (l.credit || 0), 0);
  if (Math.abs(td - tc) > 0.005) { alert('借贷金额不平衡，请检查！'); return; }

  const id = editingVoucherId || ('v_' + Date.now());
  const no = editingVoucherId
    ? DB.vouchers.find(v => v.id === id)?.no
    : DB.nextVoucherNo(period);

  const voucher = {
    id, no, period, date, lines, status: 'normal',
    summary: lines[0]?.summary || '', createdAt: new Date().toISOString()
  };

  if (editingVoucherId) {
    const idx = DB.vouchers.findIndex(v => v.id === editingVoucherId);
    if (idx >= 0) DB.vouchers[idx] = voucher;
  } else {
    DB.vouchers.push(voucher);
  }
  DB.save();
  alert(`凭证已保存：记-${no}`);
  initEntry();
}

// ── 科目管理 ──────────────────────────────
function renderAccounts() {
  const searchVal = ($('acc-search-input')?.value || '').toLowerCase();
  const typeFilter = $('acc-type-filter')?.value || '';
  let list = DB.accounts.filter(a => {
    const matchSearch = !searchVal || a.code.includes(searchVal) || a.name.includes(searchVal);
    const matchType = !typeFilter || a.type === typeFilter;
    return matchSearch && matchType;
  });
  list.sort((a, b) => a.code.localeCompare(b.code));
  const tbody = $('accounts-tbody');
  tbody.innerHTML = list.map(a => `
    <tr>
      <td>${escHtml(a.code)}</td>
      <td><strong>${escHtml(a.name)}</strong></td>
      <td><span class="tag ${typeTag(a.type)}">${a.type}</span></td>
      <td class="center">${a.dc === '借' ? '<span class="tag tag-blue">借</span>' : '<span class="tag tag-green">贷</span>'}</td>
      <td>
        <button class="btn btn-sm" onclick="editAccount('${a.code}')">编辑</button>
        <button class="btn btn-sm btn-danger" style="margin-left:4px" onclick="deleteAccount('${a.code}')">删除</button>
      </td>
    </tr>`).join('');
  $('acc-count').textContent = `共 ${list.length} 个科目`;
}

function typeTag(t) {
  return { 资产: 'tag-blue', 负债: 'tag-orange', 权益: 'tag-purple', 收入: 'tag-green', 费用: 'tag-red' }[t] || 'tag-gray';
}

function deleteAccount(code) {
  const inUse = DB.vouchers.some(v => v.lines.some(l => l.code === code));
  if (inUse) { alert('该科目已有凭证，无法删除！'); return; }
  if (!confirm('确认删除该科目？')) return;
  DB.accounts = DB.accounts.filter(a => a.code !== code);
  DB.save(); renderAccounts();
}

function editAccount(code) {
  const a = DB.getAccount(code);
  if (!a) return;
  $('acc-modal-title').textContent = '编辑科目';
  $('acc-form-code').value = a.code;
  $('acc-form-name').value = a.name;
  $('acc-form-type').value = a.type;
  $('acc-form-dc').value = a.dc;
  $('acc-form-code').readOnly = true;
  openModal('acc-modal');
}

function newAccount() {
  $('acc-modal-title').textContent = '新增科目';
  $('acc-form-code').value = '';
  $('acc-form-name').value = '';
  $('acc-form-type').value = '资产';
  $('acc-form-dc').value = '借';
  $('acc-form-code').readOnly = false;
  openModal('acc-modal');
}

function saveAccount() {
  const code = $('acc-form-code').value.trim();
  const name = $('acc-form-name').value.trim();
  const type = $('acc-form-type').value;
  const dc = $('acc-form-dc').value;
  if (!code || !name) { alert('科目编码和名称不能为空'); return; }
  const existing = DB.getAccount(code);
  if (existing) {
    existing.name = name; existing.type = type; existing.dc = dc;
  } else {
    DB.accounts.push({ code, name, type, dc, parent: null });
  }
  DB.save(); closeModal('acc-modal'); renderAccounts();
}

// ── 科目余额表 ────────────────────────────
function renderBalanceSheet() {
  const period = $('bal-period')?.value || DB.currentPeriod;
  const typeF = $('bal-type-filter')?.value || '';
  let accounts = DB.accounts.filter(a => !typeF || a.type === typeF);
  accounts.sort((a, b) => a.code.localeCompare(b.code));

  let totalOB = 0, totalD = 0, totalC = 0, totalCB = 0;
  const rows = accounts.map(a => {
    const ob = DB.calcOpenBalance(a.code, period);
    const { debit, credit } = DB.calcBalance(a.code, period);
    const cb = ob + (a.dc === '借' ? debit - credit : credit - debit);
    totalOB += ob; totalD += debit; totalC += credit; totalCB += cb;
    return `<tr>
      <td>${escHtml(a.code)}</td>
      <td>${escHtml(a.name)}</td>
      <td><span class="tag ${typeTag(a.type)}">${a.type}</span></td>
      <td class="num-cell">${fmt(ob)}</td>
      <td class="num-cell debit">${fmt(debit)}</td>
      <td class="num-cell credit">${fmt(credit)}</td>
      <td class="num-cell ${cb < 0 ? 'negative' : ''}">${fmt(cb)}</td>
    </tr>`;
  }).join('');

  $('bal-tbody').innerHTML = rows || `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">📊</div><p>暂无数据</p></div></td></tr>`;
  $('bal-total-ob').textContent = fmtNum(totalOB);
  $('bal-total-d').textContent = fmtNum(totalD);
  $('bal-total-c').textContent = fmtNum(totalC);
  $('bal-total-cb').textContent = fmtNum(totalCB);
}

// ── 试算平衡表 ────────────────────────────
function renderTrialBalance() {
  const period = $('trial-period')?.value || DB.currentPeriod;
  let totalD = 0, totalC = 0;
  const accounts = DB.accounts.sort((a, b) => a.code.localeCompare(b.code));
  const rows = accounts.map(a => {
    const { debit, credit } = DB.calcBalance(a.code, period);
    if (!debit && !credit) return '';
    totalD += debit; totalC += credit;
    return `<tr>
      <td>${escHtml(a.code)}</td>
      <td>${escHtml(a.name)}</td>
      <td class="num-cell debit">${fmt(debit)}</td>
      <td class="num-cell credit">${fmt(credit)}</td>
    </tr>`;
  }).filter(Boolean).join('');

  $('trial-tbody').innerHTML = rows || `<tr><td colspan="4"><div class="empty-state"><div class="empty-icon">⚖️</div><p>当期无凭证</p></div></td></tr>`;
  $('trial-total-d').textContent = fmtNum(totalD);
  $('trial-total-c').textContent = fmtNum(totalC);
  const status = $('trial-status');
  const ok = Math.abs(totalD - totalC) < 0.01;
  status.className = 'alert ' + (ok ? 'alert-success' : 'alert-error');
  status.textContent = ok ? '✔ 借贷平衡，试算通过！' : `✘ 借贷不平衡！差额：${fmtNum(Math.abs(totalD - totalC))}`;
}

// ── 辅助：获取科目累计余额（所有期间至period）
function getAccBal(code, period) {
  let debit = 0, credit = 0;
  DB.vouchers.filter(v => v.period <= period && v.status !== 'void').forEach(v => {
    v.lines.forEach(l => { if (l.code === code) { debit += l.debit || 0; credit += l.credit || 0; } });
  });
  const acc = DB.getAccount(code);
  if (!acc) return 0;
  return acc.dc === '借' ? debit - credit : credit - debit;
}

function sumByCodes(codes, period) {
  return codes.reduce((s, c) => s + getAccBal(c, period), 0);
}

// ── 资产负债表 ────────────────────────────
function renderBS() {
  const period = $('bs-period')?.value || DB.currentPeriod;
  const g = (c) => getAccBal(c, period);

  // 资产
  const cash = g('1001') + g('1002') + g('1012');
  const ar = g('1123') + g('1122');
  const inv = g('1403') + g('1405');
  const otherCurr = g('1221') + g('1131') + g('1132');
  const totalCurrAsset = cash + ar + inv + otherCurr;
  const fa = g('1601') - g('1602');
  const ia = g('1701');
  const ltAsset = fa + ia + g('1521') + g('1801');
  const totalAsset = totalCurrAsset + ltAsset;

  // 负债
  const stLoan = g('2001');
  const ap = g('2202') + g('2201');
  const taxPay = g('2221');
  const wagePay = g('2211');
  const otherCurrLiab = g('2242') + g('2231') + g('2241');
  const totalCurrLiab = stLoan + ap + taxPay + wagePay + otherCurrLiab;
  const ltLiab = g('2501') + g('2601');
  const totalLiab = totalCurrLiab + ltLiab;

  // 权益：4103本年利润 + 动态（收入-费用尚未结转的部分）
  const capital = g('4001');
  const surplus = g('4002') + g('4101');
  // 计算收入/费用类科目净额作为动态本年利润
  let dynRevenue = 0, dynExpense = 0;
  DB.accounts.forEach(a => {
    const bal = getAccBal(a.code, period);
    if (a.type === '收入') dynRevenue += bal;
    if (a.type === '费用') dynExpense += bal;
  });
  const currentYearProfit = g('4103') + dynRevenue - dynExpense;
  const profit = currentYearProfit + g('4104');
  const totalEquity = capital + surplus + profit;
  const totalLiabEquity = totalLiab + totalEquity;

  const bsr = (label, val, cls = '') => `<tr class="report-item-row${cls ? ` ${cls}` : ''}">
    <td>${label}</td><td class="num-cell">${fmt(val)}</td></tr>`;
  const bss = (label, val) => `<tr class="report-subtotal"><td>${label}</td><td class="num-cell">${fmtNum(val)}</td></tr>`;
  const bst = (label, val) => `<tr class="report-total"><td style="font-weight:700">${label}</td><td class="num-cell" style="color:#fff;font-weight:700">${fmtNum(val)}</td></tr>`;
  const bsh = (label) => `<tr><td class="report-section-title" colspan="2">${label}</td></tr>`;

  const assetHtml = [
    bsh('流动资产'),
    bsr('货币资金', cash, 'indent-1'),
    bsr('应收票据及应收账款', ar, 'indent-1'),
    bsr('存货', inv, 'indent-1'),
    bsr('其他流动资产', otherCurr, 'indent-1'),
    bss('流动资产合计', totalCurrAsset),
    bsh('非流动资产'),
    bsr('固定资产净值', fa, 'indent-1'),
    bsr('无形资产', ia, 'indent-1'),
    bsr('其他非流动资产', g('1521') + g('1801'), 'indent-1'),
    bss('非流动资产合计', ltAsset),
    bst('资产总计', totalAsset),
  ].join('');

  const liabHtml = [
    bsh('流动负债'),
    bsr('短期借款', stLoan, 'indent-1'),
    bsr('应付票据及应付账款', ap, 'indent-1'),
    bsr('应交税费', taxPay, 'indent-1'),
    bsr('应付职工薪酬', wagePay, 'indent-1'),
    bsr('其他流动负债', otherCurrLiab, 'indent-1'),
    bss('流动负债合计', totalCurrLiab),
    bsh('非流动负债'),
    bsr('长期借款', g('2501'), 'indent-1'),
    bsr('应付债券', g('2601'), 'indent-1'),
    bss('非流动负债合计', ltLiab),
    bss('负债合计', totalLiab),
    bsh('所有者权益'),
    bsr('实收资本', capital, 'indent-1'),
    bsr('资本公积', g('4002'), 'indent-1'),
    bsr('盈余公积', g('4101'), 'indent-1'),
    bsr('本年利润（含未结转损益）', currentYearProfit, 'indent-1'),
    bsr('利润分配', g('4104'), 'indent-1'),
    bss('所有者权益合计', totalEquity),
    bst('负债和所有者权益总计', totalLiabEquity),
  ].join('');

  $('bs-asset-body').innerHTML = assetHtml;
  $('bs-liab-body').innerHTML = liabHtml;
  $('bs-period-label').textContent = period;

  // 平衡检验
  const bsOk = Math.abs(totalAsset - totalLiabEquity) < 0.01;
  $('bs-check').className = 'alert ' + (bsOk ? 'alert-success' : 'alert-warning');
  $('bs-check').textContent = bsOk ? `✔ 资产负债表平衡：资产合计 = 负债和所有者权益合计 = ${fmtNum(totalAsset)}`
    : `⚠ 表不平衡：资产 ${fmtNum(totalAsset)} ≠ 负债权益 ${fmtNum(totalLiabEquity)}，差额 ${fmtNum(Math.abs(totalAsset - totalLiabEquity))}`;
}

// ── 利润表 ────────────────────────────────
function renderPL() {
  const period = $('pl-period')?.value || DB.currentPeriod;

  function periodSum(codes, isDebit) {
    let total = 0;
    DB.vouchers.filter(v => v.period === period && v.status !== 'void').forEach(v => {
      v.lines.forEach(l => {
        if (codes.includes(l.code)) {
          total += isDebit ? (l.debit || 0) : (l.credit || 0);
        }
      });
    });
    return total;
  }

  const revenue = periodSum(['6001'], 'credit') - periodSum(['6001'], 'debit');
  const otherRevenue = periodSum(['6051'], 'credit') - periodSum(['6051'], 'debit');
  const cogs = periodSum(['6401'], 'debit') - periodSum(['6401'], 'credit');
  const otherCost = periodSum(['6402'], 'debit');
  const tax = periodSum(['6403'], 'debit');
  const grossProfit = revenue - cogs;
  const selling = periodSum(['6601'], 'debit');
  const admin = periodSum(['6602'], 'debit');
  const rd = periodSum(['6603'], 'debit');
  const finance = periodSum(['6604'], 'debit');
  const operProfit = grossProfit - otherCost - tax - selling - admin - rd - finance;
  const investIncome = periodSum(['6111'], 'credit') - periodSum(['6111'], 'debit');
  const nonOpIncome = periodSum(['6301'], 'credit');
  const nonOpExp = periodSum(['6801'], 'debit');
  const preProfit = operProfit + investIncome + nonOpIncome - nonOpExp;
  const incomeTax = preProfit * 0.25 > 0 ? preProfit * 0.25 : 0; // 简化处理
  const netProfit = preProfit - incomeTax;

  const plr = (label, val, indent = 0, isKey = false) => `<tr class="report-item-row${indent ? ` indent-${indent}` : ''}">
    <td${isKey ? ' style="font-weight:600"' : ''}>${label}</td>
    <td class="num-cell${val < 0 ? ' negative' : ''}" ${isKey ? 'style="font-weight:600"' : ''}>${fmt(val)}</td></tr>`;
  const plh = (label) => `<tr><td class="report-section-title" colspan="2">${label}</td></tr>`;
  const plt = (label, val) => `<tr class="report-total"><td style="font-weight:700">${label}</td><td class="num-cell" style="color:#fff;font-weight:700">${fmtNum(val)}</td></tr>`;

  $('pl-body').innerHTML = [
    plh('营业收入'),
    plr('一、营业收入', revenue, 0, true),
    plr('减：营业成本', cogs, 1),
    plr('　　其他业务成本', otherCost, 1),
    plr('　　税金及附加', tax, 1),
    plr('　　销售费用', selling, 1),
    plr('　　管理费用', admin, 1),
    plr('　　研发费用', rd, 1),
    plr('　　财务费用', finance, 1),
    plr('加：其他业务收入', otherRevenue, 1),
    plr('二、营业利润', operProfit, 0, true),
    plh('营业外收支'),
    plr('加：投资收益', investIncome, 1),
    plr('加：营业外收入', nonOpIncome, 1),
    plr('减：营业外支出', nonOpExp, 1),
    plr('三、利润总额', preProfit, 0, true),
    plr('减：所得税费用（估）', incomeTax, 1),
    plt('四、净利润', netProfit),
  ].join('');
  $('pl-period-label').textContent = period;

  const sign = netProfit >= 0 ? 'tag-green' : 'tag-red';
  $('pl-net-profit-badge').className = `tag ${sign}`;
  $('pl-net-profit-badge').textContent = `净利润：${fmtNum(netProfit)}`;
}

// ── 明细账 ────────────────────────────────
function renderLedger() {
  const period = $('ledger-period')?.value || DB.currentPeriod;
  const code = $('ledger-account')?.value || '';
  if (!code) {
    $('ledger-tbody').innerHTML = `<tr><td colspan="6"><div class="empty-state"><div class="empty-icon">📒</div><p>请选择科目</p></div></td></tr>`;
    $('ledger-acc-info').innerHTML = '';
    return;
  }
  const acc = DB.getAccount(code);
  if (!acc) return;
  const ob = DB.calcOpenBalance(code, period);
  let running = ob;

  const vlines = [];
  DB.vouchers.filter(v => v.period === period && v.status !== 'void').forEach(v => {
    v.lines.forEach(l => {
      if (l.code === code) vlines.push({ ...l, voucherNo: v.no, date: v.date || v.period });
    });
  });
  vlines.sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  const rows = vlines.map(l => {
    const dr = l.debit || 0, cr = l.credit || 0;
    running += acc.dc === '借' ? dr - cr : cr - dr;
    return `<tr>
      <td>${l.date || '—'}</td>
      <td><span class="tag tag-blue">记-${l.voucherNo}</span></td>
      <td>${escHtml(l.summary || '')}</td>
      <td class="num-cell debit">${dr ? fmtNum(dr) : '—'}</td>
      <td class="num-cell credit">${cr ? fmtNum(cr) : '—'}</td>
      <td class="num-cell ${running < 0 ? 'negative' : ''}">${fmtNum(running)}</td>
    </tr>`;
  }).join('');

  $('ledger-acc-info').innerHTML = `
    <span>科目：</span><strong>${acc.code} ${acc.name}</strong>
    <span style="margin-left:20px">类型：</span><strong>${acc.type}</strong>
    <span style="margin-left:20px">期初余额：</span><strong>${fmtNum(ob)}</strong>
    <span style="margin-left:20px">期末余额：</span><strong>${fmtNum(running)}</strong>`;

  $('ledger-tbody').innerHTML = vlines.length === 0
    ? `<tr><td colspan="6"><div class="empty-state"><div class="empty-icon">📒</div><p>当期该科目无发生额</p></div></td></tr>`
    : `<tr style="background:#f0f4ff;font-weight:600"><td colspan="2">期初余额</td><td></td><td class="num-cell">—</td><td class="num-cell">—</td><td class="num-cell">${fmtNum(ob)}</td></tr>` + rows;
}

function populateLedgerAccounts() {
  const sel = $('ledger-account');
  if (!sel) return;
  sel.innerHTML = '<option value="">-- 请选择科目 --</option>'
    + DB.accounts.sort((a, b) => a.code.localeCompare(b.code))
      .map(a => `<option value="${a.code}">${a.code} ${escHtml(a.name)}</option>`).join('');
}

// ── 期间选择器填充 ────────────────────────
function populatePeriodSelects() {
  const periods = DB.getPeriods();
  const ids = ['entry-period', 'vl-period', 'bal-period', 'trial-period', 'bs-period', 'pl-period', 'ledger-period'];
  ids.forEach(id => {
    const el = $(id);
    if (!el) return;
    const cur = el.value || DB.currentPeriod;
    el.innerHTML = periods.map(p => `<option value="${p}"${p === cur ? ' selected' : ''}>${p}</option>`).join('');
  });
  if ($('header-period')) $('header-period').textContent = DB.currentPeriod;
  if ($('header-period-text')) $('header-period-text').textContent = DB.currentPeriod;
}

// ── 模态框 ────────────────────────────────
function openModal(id) {
  const m = $(id);
  if (m) { m.classList.add('open'); }
}
function closeModal(id) {
  const m = $(id);
  if (m) { m.classList.remove('open'); }
}

// ── 初始化 ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  DB.load();
  populatePeriodSelects();
  populateLedgerAccounts();
  initEntry();
  navigate('page-home');

  // 菜单点击
  document.querySelectorAll('.menu-item').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.page));
  });

  // 模态框背景关闭
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
  });

  // 期间变更联动
  ['bal-period', 'trial-period'].forEach(id => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('change', () => {
      if (id === 'bal-period') renderBalanceSheet();
      if (id === 'trial-period') renderTrialBalance();
    });
  });
  const bsp = $('bs-period'); if (bsp) bsp.addEventListener('change', renderBS);
  const plp = $('pl-period'); if (plp) plp.addEventListener('change', renderPL);
  const lp = $('ledger-period'); if (lp) lp.addEventListener('change', renderLedger);
  const la = $('ledger-account'); if (la) la.addEventListener('change', renderLedger);
  const vlp = $('vl-period'); if (vlp) vlp.addEventListener('change', () => { voucherListPeriod = $('vl-period').value; renderVoucherList(); });

  // 科目搜索
  const as = $('acc-search-input'); if (as) as.addEventListener('input', renderAccounts);
  const atf = $('acc-type-filter'); if (atf) atf.addEventListener('change', renderAccounts);
});
