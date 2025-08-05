// 模板工具类
class TemplateManager {
  constructor() {
    this.templates = {};
    this.loadTemplates();
  }

  // 加载所有模板
  loadTemplates() {
    const templateElements = document.querySelectorAll('template');
    templateElements.forEach(template => {
      this.templates[template.id] = template;
    });
  }

  // 克隆模板
  clone(templateId) {
    const template = this.templates[templateId];
    if (!template) {
      console.error(`Template ${templateId} not found`);
      return null;
    }
    return template.content.cloneNode(true);
  }

  // 创建搜索容器
  createSearchContainer(placeholder = 'Search', value = '') {
    const fragment = this.clone('search-container-template');
    const input = fragment.querySelector('.search-input');
    input.placeholder = placeholder;
    input.value = value;
    return fragment;
  }

  // 创建菜品项目
  createMenuItem(item, quantity = 0, searchTerm = '') {
    const fragment = this.clone('menu-item-template');
    
    // 设置图片
    const imageContainer = fragment.querySelector('.dish-image-container');
    const img = fragment.querySelector('.dish-image');
    const imagePath = `./dish_images/${item.dish_name}.jpg`;
    
    img.src = imagePath;
    img.alt = item.dish_name;
    img.onerror = function() {
      this.src = DEFAULT_DISH_IMAGE;
      this.alt = '默认图片';
    };
    
    imageContainer.onclick = () => showLargeImage(imagePath, item.dish_name);
    
    // 设置菜品信息
    const nameEl = fragment.querySelector('.dish-name');
    const priceEl = fragment.querySelector('.dish-price');
    const descEl = fragment.querySelector('.dish-description');
    const categoryEl = fragment.querySelector('.dish-category');
    const soldOutEl = fragment.querySelector('.dish-sold-out');
    const quantityEl = fragment.querySelector('.dish-quantity');
    
    nameEl.innerHTML = this.highlightMatch(item.dish_name, searchTerm);
    priceEl.textContent = `￥${item.dish_price}`;
    descEl.innerHTML = this.highlightMatch(item.dish_description || '', searchTerm);
    
    // 分类处理
    if (item.dish_category && item.dish_category.trim()) {
      categoryEl.innerHTML = `分类: ${this.highlightMatch(item.dish_category, searchTerm)}`;
      categoryEl.style.display = 'block';
    } else {
      categoryEl.style.display = 'none';
    }
    
    // 售完状态
    if (item.dish_sold_out) {
      soldOutEl.classList.add('visible');
    }
    
    quantityEl.textContent = `数量: ${quantity}`;
    
    // 设置按钮
    const removeBtn = fragment.querySelector('.btn-remove');
    const addBtn = fragment.querySelector('.btn-add');
    
    removeBtn.onclick = () => removeDish(item.dish_name);
    addBtn.onclick = () => addDish(item.dish_name);
    
    removeBtn.disabled = quantity === 0 || item.dish_sold_out;
    addBtn.disabled = item.dish_sold_out;
    
    return fragment;
  }

  // 创建订单项目
  createOrderItem(orderItem, index) {
    const fragment = this.clone('order-item-template');
    
    const nameEl = fragment.querySelector('.order-item-name');
    const quantityEl = fragment.querySelector('.order-item-quantity');
    const priceEl = fragment.querySelector('.order-item-price');
    const totalEl = fragment.querySelector('.order-item-total');
    
    nameEl.textContent = `#${index + 1} - ${orderItem.dish_name}`;
    quantityEl.textContent = `数量: ${orderItem.quantity}`;
    priceEl.textContent = `￥${orderItem.dish_price}`;
    totalEl.textContent = `￥${(orderItem.dish_price * orderItem.quantity).toFixed(2)}`;
    
    return fragment;
  }

  // 创建订单头部
  createOrderHeader() {
    return this.clone('order-header-template');
  }

  // 创建管理按钮
  createManagementButtons() {
    return this.clone('management-buttons-template');
  }

  // 创建菜单编辑头部
  createMenuEditHeader() {
    return this.clone('menu-edit-header-template');
  }

  // 创建菜单编辑项目
  createMenuEditItem(item, searchTerm = '') {
    const fragment = this.clone('menu-edit-item-template');
    
    const deleteCheckbox = fragment.querySelector('.delete-checkbox');
    const editCheckbox = fragment.querySelector('.edit-checkbox');
    const nameInput = fragment.querySelector('.dish-name-input');
    const priceInput = fragment.querySelector('.dish-price-input');
    const descInput = fragment.querySelector('.dish-description-input');
    const categoryInput = fragment.querySelector('.dish-category-input');
    const soldoutInput = fragment.querySelector('.dish-soldout-input');
    const imageSection = fragment.querySelector('.edit-image-section');
    const imageInput = fragment.querySelector('.edit-image-input');
    const clearBtn = fragment.querySelector('.clear-preview-btn');
    
    // 设置数据属性
    deleteCheckbox.setAttribute('data-dish-name', item.dish_name);
    editCheckbox.setAttribute('data-dish-name', item.dish_name);
    editCheckbox.onchange = () => selectItemForEdit(item.dish_name);
    
    // 设置input值和数据属性
    [nameInput, priceInput, descInput, categoryInput, soldoutInput].forEach(input => {
      input.setAttribute('data-dish-name', item.dish_name);
    });
    
    nameInput.value = item.dish_name;
    priceInput.value = item.dish_price;
    descInput.value = item.dish_description || '';
    categoryInput.value = item.dish_category || '';
    soldoutInput.checked = item.dish_sold_out;
    
    // 设置图片相关属性
    imageSection.setAttribute('data-dish-name', item.dish_name);
    imageInput.setAttribute('data-dish-name', item.dish_name);
    clearBtn.onclick = () => clearEditImagePreview(item.dish_name);
    
    // 搜索高亮
    if (searchTerm.trim()) {
      nameInput.classList.add('search-highlighted');
    }
    
    return fragment;
  }

  // 创建新菜品表单
  createNewMenuItem() {
    return this.clone('new-menu-item-template');
  }

  // 创建大图查看
  createLargeImage(imagePath, dishName) {
    const fragment = this.clone('large-image-template');
    
    const overlay = fragment.querySelector('.image-overlay');
    const img = fragment.querySelector('.large-image');
    const title = fragment.querySelector('.large-image-title');
    const closeBtn = fragment.querySelector('.close-large-image');
    
    overlay.onclick = closeLargeImage;
    closeBtn.onclick = closeLargeImage;
    
    // 防止点击图片时关闭
    const container = fragment.querySelector('.large-image-container');
    container.onclick = (e) => e.stopPropagation();
    
    img.src = imagePath;
    img.alt = dishName;
    img.onerror = function() {
      this.src = DEFAULT_DISH_IMAGE;
      this.alt = '默认图片';
    };
    
    title.textContent = dishName;
    
    return fragment;
  }

  // 高亮匹配文本（从原来的script.js移过来）
  highlightMatch(text, searchTerm) {
    if (!searchTerm.trim() || !text) return text;
    
    const search = searchTerm.toLowerCase();
    
    // 直接文本匹配高亮
    const directMatch = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    let highlighted = text.replace(directMatch, '<mark class="highlight-direct">$1</mark>');
    
    // 如果没有直接匹配，尝试拼音匹配高亮
    if (highlighted === text) {
      const textPinyin = getPinyin(text);
      
      // 检查是否有拼音匹配
      if (textPinyin.pinyin.includes(search) || textPinyin.shuangpin.includes(search)) {
        // 简单的拼音匹配高亮 - 高亮整个词
        highlighted = `<mark class="highlight-pinyin">${text}</mark>`;
      }
      
      // 检查首字母匹配
      const initials = text.split('').map(char => 
        pinyinDict[char] ? pinyinDict[char][0] : char.toLowerCase()
      ).join('');
      
      if (initials.includes(search)) {
        highlighted = `<mark class="highlight-initial">${text}</mark>`;
      }
    }
    
    return highlighted;
  }

  // 创建简单的div元素
  createDiv(className, textContent = '') {
    const div = document.createElement('div');
    div.className = className;
    div.textContent = textContent;
    return div;
  }

  // 创建简单的按钮元素
  createButton(className, textContent, onclick) {
    const button = document.createElement('button');
    button.className = className;
    button.textContent = textContent;
    if (onclick) button.onclick = onclick;
    return button;
  }
}

// 创建全局模板管理器实例
let templateManager;

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
  templateManager = new TemplateManager();
});
