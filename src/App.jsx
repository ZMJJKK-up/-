import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  ClipboardList,
  Home,
  LayoutDashboard,
  Mail,
  Package,
  PenLine,
  Phone,
  Plus,
  Save,
  Search,
  Trash2,
  Users
} from 'lucide-react';
import { api } from './api.js';

const fallbackProducts = [
  {
    id: 'sample-1',
    name: '云隐三人沙发',
    category: '客厅',
    material: '亚麻面料 / 白蜡木',
    price: 12800,
    image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    description: '低矮比例与柔和包裹感，适合现代客厅与样板间。',
    featured: true
  },
  {
    id: 'sample-2',
    name: '序列餐桌',
    category: '餐厅',
    material: '烟熏橡木 / 哑光金属',
    price: 9600,
    image_url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    description: '克制线条与稳定结构，可支持 6-8 人用餐。',
    featured: true
  },
  {
    id: 'sample-3',
    name: '栖木 lounge chair',
    category: '休闲椅',
    material: '黑胡桃木 / 真皮',
    price: 6800,
    image_url: 'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1200&q=80',
    description: '人体工学倾角和自然皮革，呈现阅读角的安静质感。',
    featured: true
  }
];

const emptyProject = {
  title: '',
  client_name: '',
  project_type: '',
  location: '',
  budget: '',
  status: 'planning',
  due_date: '',
  notes: ''
};

const emptyProduct = {
  name: '',
  category: '',
  material: '',
  price: '',
  image_url: '',
  description: '',
  featured: false
};

const emptyInquiry = {
  customer_name: '',
  phone: '',
  email: '',
  interest: '全屋定制',
  message: ''
};

const projectStatus = {
  planning: '规划中',
  designing: '设计中',
  producing: '生产中',
  installing: '安装中',
  completed: '已完成'
};

const inquiryStatus = {
  new: '新询盘',
  contacted: '已联系',
  quoted: '已报价',
  closed: '已关闭'
};

function currency(value) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function IconButton({ label, icon: Icon, onClick, variant = 'ghost', type = 'button' }) {
  return (
    <button className={`icon-button ${variant}`} onClick={onClick} type={type} aria-label={label} title={label}>
      <Icon size={18} />
    </button>
  );
}

function Website({ products, onInquirySubmit, inquiryState, setInquiryState, inquiryMessage }) {
  const featured = products.filter((product) => product.featured).slice(0, 3);
  const visibleProducts = featured.length ? featured : products.slice(0, 3);

  function updateInquiry(field, value) {
    setInquiryState((current) => ({ ...current, [field]: value }));
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">MU XU FURNITURE STUDIO</p>
          <h1>木叙家居</h1>
          <p className="hero-copy">以克制线条、天然材质与工程级交付，构建住宅、酒店与办公空间的长期质感。</p>
          <div className="hero-actions">
            <a href="#products" className="primary-link">
              查看系列 <ArrowRight size={18} />
            </a>
            <a href="#inquiry" className="secondary-link">预约方案</a>
          </div>
        </div>
        <div className="hero-metrics" aria-label="品牌数据">
          <div>
            <strong>12</strong>
            <span>年木作经验</span>
          </div>
          <div>
            <strong>460+</strong>
            <span>项目交付</span>
          </div>
          <div>
            <strong>35</strong>
            <span>材质工艺库</span>
          </div>
        </div>
      </section>

      <section className="section intro-grid">
        <div>
          <p className="eyebrow">DESIGN PRINCIPLE</p>
          <h2>让家具安静地进入空间，而不是抢走空间。</h2>
        </div>
        <div className="intro-copy">
          <p>我们为现代住宅、精品酒店与办公空间提供成品家具、定制柜体、软装协同与现场安装管理。</p>
          <p>每个项目从需求记录、尺寸复核、打样、生产到交付都进入后台管理，保证设计表达和交付节点一致。</p>
        </div>
      </section>

      <section className="section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED PIECES</p>
            <h2>核心家具系列</h2>
          </div>
          <a href="#inquiry" className="text-link">获取报价</a>
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <img src={product.image_url} alt={product.name} />
              <div>
                <div className="product-meta">
                  <span>{product.category}</span>
                  <strong>{currency(product.price)}</strong>
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <small>{product.material}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-band">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PROJECT FLOW</p>
            <h2>从方案到落地的四步协作</h2>
          </div>
        </div>
        <div className="process-grid">
          {['需求梳理', '空间深化', '工厂生产', '现场交付'].map((step, index) => (
            <div className="process-item" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step}</h3>
              <p>{['记录预算、风格和尺寸', '确认材质、结构和图纸', '跟进排产、质检和包装', '安装验收、维护归档'][index]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section inquiry-layout" id="inquiry">
        <div>
          <p className="eyebrow">CONTACT</p>
          <h2>提交空间需求</h2>
          <p>留下基本信息后，后台会生成一条新询盘，便于销售与设计团队继续跟进。</p>
          <div className="contact-list">
            <span><Phone size={16} /> 400-820-2026</span>
            <span><Mail size={16} /> hello@muxu-furniture.com</span>
          </div>
        </div>
        <form className="form-panel" onSubmit={onInquirySubmit}>
          <Field label="姓名">
            <input value={inquiryState.customer_name} onChange={(event) => updateInquiry('customer_name', event.target.value)} required />
          </Field>
          <Field label="电话">
            <input value={inquiryState.phone} onChange={(event) => updateInquiry('phone', event.target.value)} required />
          </Field>
          <Field label="邮箱">
            <input type="email" value={inquiryState.email} onChange={(event) => updateInquiry('email', event.target.value)} />
          </Field>
          <Field label="感兴趣项目">
            <select value={inquiryState.interest} onChange={(event) => updateInquiry('interest', event.target.value)}>
              <option>全屋定制</option>
              <option>客厅系列</option>
              <option>酒店项目</option>
              <option>办公空间</option>
            </select>
          </Field>
          <Field label="需求说明">
            <textarea rows="4" value={inquiryState.message} onChange={(event) => updateInquiry('message', event.target.value)} />
          </Field>
          <button className="submit-button" type="submit">
            提交询盘 <ArrowRight size={18} />
          </button>
          {inquiryMessage && <p className="form-message">{inquiryMessage}</p>}
        </form>
      </section>
    </main>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="stat-card">
      <Icon size={20} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Admin({ dashboard, products, projects, inquiries, reloadAll }) {
  const [section, setSection] = useState('projects');
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingProductId, setEditingProductId] = useState(null);
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState('');

  const filteredProjects = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return projects;
    return projects.filter((item) =>
      [item.title, item.client_name, item.project_type, item.location, item.status].some((value) =>
        String(value || '').toLowerCase().includes(keyword)
      )
    );
  }, [projects, search]);

  async function saveProject(event) {
    event.preventDefault();
    if (editingProjectId) {
      await api.updateProject(editingProjectId, projectForm);
      setNotice('项目已更新');
    } else {
      await api.createProject(projectForm);
      setNotice('项目已创建');
    }
    setProjectForm(emptyProject);
    setEditingProjectId(null);
    reloadAll();
  }

  async function saveProduct(event) {
    event.preventDefault();
    if (editingProductId) {
      await api.updateProduct(editingProductId, productForm);
      setNotice('产品已更新');
    } else {
      await api.createProduct(productForm);
      setNotice('产品已创建');
    }
    setProductForm(emptyProduct);
    setEditingProductId(null);
    reloadAll();
  }

  async function removeProject(id) {
    await api.deleteProject(id);
    setNotice('项目已删除');
    reloadAll();
  }

  async function removeProduct(id) {
    await api.deleteProduct(id);
    setNotice('产品已删除');
    reloadAll();
  }

  async function updateInquiry(id, status) {
    await api.updateInquiry(id, { status });
    setNotice('询盘状态已更新');
    reloadAll();
  }

  async function removeInquiry(id) {
    await api.deleteInquiry(id);
    setNotice('询盘已删除');
    reloadAll();
  }

  const projectCount = projects.length;
  const activeProjects = projects.filter((item) => item.status !== 'completed').length;
  const newInquiries = inquiries.filter((item) => item.status === 'new').length;

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <p className="eyebrow">ADMIN</p>
          <h2>项目管理后台</h2>
        </div>
        <nav>
          <button className={section === 'projects' ? 'active' : ''} onClick={() => setSection('projects')}><ClipboardList size={18} /> 项目</button>
          <button className={section === 'products' ? 'active' : ''} onClick={() => setSection('products')}><Package size={18} /> 产品</button>
          <button className={section === 'inquiries' ? 'active' : ''} onClick={() => setSection('inquiries')}><Users size={18} /> 询盘</button>
        </nav>
      </aside>

      <section className="admin-content">
        <div className="admin-top">
          <div>
            <p className="eyebrow">OPERATIONS</p>
            <h1>交付与商机总览</h1>
          </div>
          <div className="search-box">
            <Search size={18} />
            <input placeholder="搜索项目、客户、城市" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
        </div>

        <div className="stat-grid">
          <Stat icon={LayoutDashboard} label="项目总数" value={projectCount} />
          <Stat icon={CalendarDays} label="进行中" value={activeProjects} />
          <Stat icon={Mail} label="新询盘" value={newInquiries} />
          <Stat icon={BarChart3} label="产品数" value={dashboard?.productStats?.count || products.length} />
        </div>

        {notice && <div className="notice"><Check size={16} /> {notice}</div>}

        {section === 'projects' && (
          <div className="admin-grid">
            <form className="form-panel admin-form" onSubmit={saveProject}>
              <h3>{editingProjectId ? '编辑项目' : '新建项目'}</h3>
              <Field label="项目名称"><input value={projectForm.title} onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value })} required /></Field>
              <Field label="客户"><input value={projectForm.client_name} onChange={(event) => setProjectForm({ ...projectForm, client_name: event.target.value })} required /></Field>
              <Field label="类型"><input value={projectForm.project_type} onChange={(event) => setProjectForm({ ...projectForm, project_type: event.target.value })} required /></Field>
              <Field label="城市"><input value={projectForm.location} onChange={(event) => setProjectForm({ ...projectForm, location: event.target.value })} required /></Field>
              <Field label="预算"><input type="number" value={projectForm.budget} onChange={(event) => setProjectForm({ ...projectForm, budget: event.target.value })} /></Field>
              <Field label="状态">
                <select value={projectForm.status} onChange={(event) => setProjectForm({ ...projectForm, status: event.target.value })}>
                  {Object.entries(projectStatus).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                </select>
              </Field>
              <Field label="交付日期"><input type="date" value={projectForm.due_date || ''} onChange={(event) => setProjectForm({ ...projectForm, due_date: event.target.value })} /></Field>
              <Field label="备注"><textarea rows="3" value={projectForm.notes} onChange={(event) => setProjectForm({ ...projectForm, notes: event.target.value })} /></Field>
              <button className="submit-button" type="submit"><Save size={17} /> 保存项目</button>
            </form>

            <div className="table-panel">
              <table>
                <thead>
                  <tr>
                    <th>项目</th>
                    <th>客户</th>
                    <th>预算</th>
                    <th>状态</th>
                    <th>交付</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProjects.map((project) => (
                    <tr key={project.id}>
                      <td><strong>{project.title}</strong><span>{project.location} / {project.project_type}</span></td>
                      <td>{project.client_name}</td>
                      <td>{currency(project.budget)}</td>
                      <td><span className={`pill ${project.status}`}>{projectStatus[project.status]}</span></td>
                      <td>{project.due_date || '待定'}</td>
                      <td className="actions">
                        <IconButton label="编辑" icon={PenLine} onClick={() => { setEditingProjectId(project.id); setProjectForm({ ...project, due_date: project.due_date || '' }); }} />
                        <IconButton label="删除" icon={Trash2} variant="danger" onClick={() => removeProject(project.id)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === 'products' && (
          <div className="admin-grid">
            <form className="form-panel admin-form" onSubmit={saveProduct}>
              <h3>{editingProductId ? '编辑产品' : '新建产品'}</h3>
              <Field label="名称"><input value={productForm.name} onChange={(event) => setProductForm({ ...productForm, name: event.target.value })} required /></Field>
              <Field label="分类"><input value={productForm.category} onChange={(event) => setProductForm({ ...productForm, category: event.target.value })} required /></Field>
              <Field label="材质"><input value={productForm.material} onChange={(event) => setProductForm({ ...productForm, material: event.target.value })} required /></Field>
              <Field label="价格"><input type="number" value={productForm.price} onChange={(event) => setProductForm({ ...productForm, price: event.target.value })} required /></Field>
              <Field label="图片 URL"><input value={productForm.image_url} onChange={(event) => setProductForm({ ...productForm, image_url: event.target.value })} required /></Field>
              <Field label="说明"><textarea rows="3" value={productForm.description} onChange={(event) => setProductForm({ ...productForm, description: event.target.value })} /></Field>
              <label className="check-field">
                <input type="checkbox" checked={Boolean(productForm.featured)} onChange={(event) => setProductForm({ ...productForm, featured: event.target.checked })} />
                官网精选展示
              </label>
              <button className="submit-button" type="submit"><Save size={17} /> 保存产品</button>
            </form>

            <div className="product-admin-grid">
              {products.map((product) => (
                <article className="mini-product" key={product.id}>
                  <img src={product.image_url} alt={product.name} />
                  <div>
                    <span>{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{currency(product.price)} / {product.material}</p>
                  </div>
                  <div className="actions">
                    <IconButton label="编辑" icon={PenLine} onClick={() => { setEditingProductId(product.id); setProductForm(product); }} />
                    <IconButton label="删除" icon={Trash2} variant="danger" onClick={() => removeProduct(product.id)} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {section === 'inquiries' && (
          <div className="table-panel">
            <table>
              <thead>
                <tr>
                  <th>客户</th>
                  <th>联系方式</th>
                  <th>需求</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td><strong>{inquiry.customer_name}</strong><span>{inquiry.email || '未留邮箱'}</span></td>
                    <td>{inquiry.phone}</td>
                    <td><strong>{inquiry.interest}</strong><span>{inquiry.message}</span></td>
                    <td>
                      <select value={inquiry.status} onChange={(event) => updateInquiry(inquiry.id, event.target.value)}>
                        {Object.entries(inquiryStatus).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                      </select>
                    </td>
                    <td className="actions">
                      <IconButton label="删除" icon={Trash2} variant="danger" onClick={() => removeInquiry(inquiry.id)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export function App() {
  const [view, setView] = useState('site');
  const [products, setProducts] = useState(fallbackProducts);
  const [projects, setProjects] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [apiError, setApiError] = useState('');
  const [inquiryState, setInquiryState] = useState(emptyInquiry);
  const [inquiryMessage, setInquiryMessage] = useState('');

  async function reloadAll() {
    try {
      const [productData, projectData, inquiryData, dashboardData] = await Promise.all([
        api.products(),
        api.projects(),
        api.inquiries(),
        api.dashboard()
      ]);
      setProducts(productData);
      setProjects(projectData);
      setInquiries(inquiryData);
      setDashboard(dashboardData);
      setApiError('');
    } catch (error) {
      setApiError(error.message);
    }
  }

  useEffect(() => {
    reloadAll();
  }, []);

  async function submitInquiry(event) {
    event.preventDefault();
    try {
      await api.createInquiry(inquiryState);
      setInquiryState(emptyInquiry);
      setInquiryMessage('提交成功，我们会尽快联系你。');
      reloadAll();
    } catch (error) {
      setInquiryMessage(`提交失败：${error.message}`);
    }
  }

  return (
    <div>
      <header className="site-header">
        <button className="brand" onClick={() => setView('site')}>
          <span>木叙</span>
          <small>Furniture Studio</small>
        </button>
        <nav>
          <button className={view === 'site' ? 'active' : ''} onClick={() => setView('site')}><Home size={17} /> 官网</button>
          <button className={view === 'admin' ? 'active' : ''} onClick={() => setView('admin')}><LayoutDashboard size={17} /> 后台</button>
        </nav>
      </header>

      {apiError && (
        <div className="api-banner">
          <strong>API 暂未连接：</strong>{apiError}。请确认已导入 `database/schema.sql` 并配置 `.env`。
        </div>
      )}

      {view === 'site' ? (
        <Website
          products={products}
          inquiryState={inquiryState}
          setInquiryState={setInquiryState}
          inquiryMessage={inquiryMessage}
          onInquirySubmit={submitInquiry}
        />
      ) : (
        <Admin
          dashboard={dashboard}
          products={products}
          projects={projects}
          inquiries={inquiries}
          reloadAll={reloadAll}
        />
      )}
    </div>
  );
}
