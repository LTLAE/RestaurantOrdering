// This script was mainly done by GPT-4o and Claude Sonnet 4
// Longtail have no idea about JavaScript. It is evil and Longtail would never touch it.

// Global constants
const DEFAULT_DISH_IMAGE = './Dish_image_notfound.jpg';

const menuList = document.getElementById('menu-list');
const orderList = document.getElementById('order-list');
const customerOrderList = document.getElementById('customer-order-list');
const menuEditor = document.getElementById('menu-editor');
const toggleViewBtn = document.getElementById('toggle-view');

// =================== 拼音转换和搜索功能 ===================
// 简化的拼音字典 - 常用汉字的拼音映射
const pinyinDict = {
  // 食材类
  '鱼': 'yu', '肉': 'rou', '鸡': 'ji', '蛋': 'dan', '牛': 'niu', '羊': 'yang', '猪': 'zhu', 
  '虾': 'xia', '蟹': 'xie', '贝': 'bei', '鸭': 'ya', '鹅': 'e', '兔': 'tu',
  
  // 蔬菜类
  '菜': 'cai', '豆': 'dou', '腐': 'fu', '土': 'tu', '萝': 'luo', '卜': 'bo', '白': 'bai',
  '番': 'fan', '茄': 'qie', '青': 'qing', '椒': 'jiao', '洋': 'yang', '葱': 'cong',
  '冬': 'dong', '瓜': 'gua', '南': 'nan', '丝': 'si', '木': 'mu', '耳': 'er', 
  '银': 'yin', '海': 'hai', '带': 'dai', '紫': 'zi', '芹': 'qin', '韭': 'jiu',
  '生': 'sheng', '菠': 'bo', '萝': 'luo', '卜': 'bo', '莲': 'lian', '藕': 'ou',
  '芽': 'ya', '苗': 'miao', '笋': 'sun', '菌': 'jun', '蘑': 'mo', '菇': 'gu',
  
  // 烹饪方法
  '炒': 'chao', '煮': 'zhu', '炖': 'dun', '烤': 'kao', '蒸': 'zheng', '炸': 'zha', 
  '煎': 'jian', '焖': 'men', '烧': 'shao', '拌': 'ban', '卤': 'lu', '熏': 'xun',
  '炝': 'qiang', '爆': 'bao', '溜': 'liu', '煸': 'bian', '氽': 'tun', '涮': 'shuan',
  
  // 颜色
  '红': 'hong', '白': 'bai', '绿': 'lv', '黄': 'huang', '黑': 'hei', '青': 'qing',
  '金': 'jin', '银': 'yin', '橙': 'cheng', '紫': 'zi', '粉': 'fen', '棕': 'zong',
  
  // 经典菜名
  '宫': 'gong', '保': 'bao', '丁': 'ding', '糖': 'tang', '醋': 'cu', '辣': 'la', 
  '酸': 'suan', '甜': 'tian', '麻': 'ma', '婆': 'po', '回': 'hui', '锅': 'guo',
  '水': 'shui', '煮': 'zhu', '清': 'qing', '蒸': 'zheng', '口': 'kou', '水': 'shui',
  '毛': 'mao', '血': 'xue', '旺': 'wang', '夫': 'fu', '妻': 'qi', '片': 'pian',
  '肺': 'fei', '鱼': 'yu', '香': 'xiang', '锅': 'guo', '巴': 'ba', '蜀': 'shu',
  
  // 调料配菜
  '盐': 'yan', '酱': 'jiang', '醋': 'cu', '油': 'you', '糖': 'tang', '蒜': 'suan',
  '姜': 'jiang', '椒': 'jiao', '料': 'liao', '味': 'wei', '精': 'jing', '酒': 'jiu',
  '葱': 'cong', '香': 'xiang', '菜': 'cai', '芫': 'yan', '荽': 'sui', '芝': 'zhi',
  '麻': 'ma', '花': 'hua', '生': 'sheng', '桂': 'gui', '皮': 'pi', '八': 'ba',
  '角': 'jiao', '草': 'cao', '果': 'guo', '丁': 'ding', '香': 'xiang',
  
  // 形状描述
  '丝': 'si', '片': 'pian', '块': 'kuai', '条': 'tiao', '丁': 'ding', '段': 'duan',
  '圈': 'quan', '花': 'hua', '球': 'qiu', '卷': 'juan', '饼': 'bing', '糕': 'gao',
  
  // 口感描述
  '香': 'xiang', '脆': 'cui', '嫩': 'nen', '鲜': 'xian', '美': 'mei', '味': 'wei',
  '滑': 'hua', '软': 'ruan', '糯': 'nuo', '酥': 'su', '爽': 'shuang', '鲜': 'xian',
  '肥': 'fei', '瘦': 'shou',
  
  // 大小程度
  '小': 'xiao', '大': 'da', '老': 'lao', '新': 'xin', '家': 'jia', '常': 'chang',
  '特': 'te', '色': 'se', '招': 'zhao', '牌': 'pai', '精': 'jing', '品': 'pin',
  
  // 主食类
  '饭': 'fan', '面': 'mian', '粥': 'zhou', '稀': 'xi', '干': 'gan', '包': 'bao', 
  '子': 'zi', '饺': 'jiao', '馒': 'man', '头': 'tou', '花': 'hua', '卷': 'juan',
  '河': 'he', '粉': 'fen', '米': 'mi', '线': 'xian', '条': 'tiao', '粉': 'fen',
  '拉': 'la', '面': 'mian', '刀': 'dao', '削': 'xue', '云': 'yun', '吞': 'tun',
  
  // 饮品类
  '可': 'ke', '乐': 'le', '雪': 'xue', '碧': 'bi', '茶': 'cha', '咖': 'ka', '啡': 'fei',
  '果': 'guo', '汁': 'zhi', '奶': 'nai', '豆': 'dou', '浆': 'jiang', '酸': 'suan',
  '奶': 'nai', '柠': 'ning', '檬': 'meng', '蜂': 'feng', '蜜': 'mi', '水': 'shui',
  
  // 数字
  '一': 'yi', '二': 'er', '三': 'san', '四': 'si', '五': 'wu', '六': 'liu', 
  '七': 'qi', '八': 'ba', '九': 'jiu', '十': 'shi', '百': 'bai', '千': 'qian',
  
  // 其他常用字
  '好': 'hao', '吃': 'chi', '的': 'de', '了': 'le', '和': 'he', '与': 'yu',
  '或': 'huo', '及': 'ji', '配': 'pei', '加': 'jia', '减': 'jian', '不': 'bu',
  '无': 'wu', '有': 'you', '个': 'ge', '只': 'zhi', '份': 'fen', '盘': 'pan',
  '碗': 'wan', '杯': 'bei', '瓶': 'ping', '罐': 'guan', '桶': 'tong', '包': 'bao',
  '袋': 'dai', '盒': 'he', '箱': 'xiang', '斤': 'jin', '两': 'liang', '克': 'ke'
};

// 双拼自然码映射表
const shuangpinMap = {
  // 声母映射
  'zh': 'v', 'ch': 'i', 'sh': 'u',
  // 韵母映射
  'ai': 'l', 'an': 'j', 'ang': 'h', 'ao': 'k', 
  'ei': 'z', 'en': 'f', 'eng': 'g', 'er': 'r',
  'ia': 'w', 'ian': 'm', 'iang': 'd', 'iao': 'c', 
  'ie': 'x', 'in': 'n', 'ing': 'y', 'iong': 's', 'iu': 'q',
  'ong': 's', 'ou': 'b', 
  'ua': 'w', 'uai': 'y', 'uan': 'r', 'uang': 'd', 
  'ue': 't', 'ui': 'v', 'un': 'p', 'uo': 'o',
  've': 't', 'v': 'v'
};

// 转换拼音为双拼自然码
function convertToShuangpin(pinyin) {
  let result = pinyin;
  
  // 处理声母
  if (pinyin.startsWith('zh')) {
    result = 'v' + pinyin.substring(2);
  } else if (pinyin.startsWith('ch')) {
    result = 'i' + pinyin.substring(2);
  } else if (pinyin.startsWith('sh')) {
    result = 'u' + pinyin.substring(2);
  }
  
  // 处理韵母
  for (const [full, short] of Object.entries(shuangpinMap)) {
    if (result.endsWith(full)) {
      result = result.substring(0, result.length - full.length) + short;
      break;
    }
  }
  
  return result;
}

// 获取文本的拼音
function getPinyin(text) {
  let pinyin = '';
  let shuangpin = '';
  
  for (let char of text) {
    if (pinyinDict[char]) {
      const py = pinyinDict[char];
      pinyin += py;
      shuangpin += convertToShuangpin(py);
    } else {
      pinyin += char.toLowerCase();
      shuangpin += char.toLowerCase();
    }
  }
  
  return { pinyin, shuangpin };
}

// 搜索匹配函数
function isMatchingSearch(item, searchTerm) {
  if (!searchTerm.trim()) return true;
  
  const search = searchTerm.toLowerCase();
  const itemName = item.dish_name.toLowerCase();
  const itemDesc = (item.dish_description || '').toLowerCase();
  const itemCategory = (item.dish_category || '').toLowerCase();
  
  // 1. 直接文本匹配（模糊查找）
  if (itemName.includes(search) || itemDesc.includes(search) || itemCategory.includes(search)) {
    return true;
  }
  
  // 2. 拼音匹配
  const namePinyin = getPinyin(item.dish_name);
  const descPinyin = getPinyin(item.dish_description || '');
  const categoryPinyin = getPinyin(item.dish_category || '');
  
  // 全拼匹配
  if (namePinyin.pinyin.includes(search) || 
      descPinyin.pinyin.includes(search) || 
      categoryPinyin.pinyin.includes(search)) {
    return true;
  }
  
  // 双拼自然码匹配
  if (namePinyin.shuangpin.includes(search) || 
      descPinyin.shuangpin.includes(search) || 
      categoryPinyin.shuangpin.includes(search)) {
    return true;
  }
  
  // 3. 拼音首字母匹配
  const nameInitials = item.dish_name.split('').map(char => 
    pinyinDict[char] ? pinyinDict[char][0] : char.toLowerCase()
  ).join('');
  
  if (nameInitials.includes(search)) {
    return true;
  }
  
  return false;
}

const customerPage = document.getElementById('customer-page');
const kitchenPage = document.getElementById('kitchen-page');

let isKitchenView = false;

// Global table configuration
const TABLE_ID = 1; // This is temporary

// 动态获取API基础URL的函数
const getApiBaseUrl = () => {
    // 如果有环境变量设置（可通过window全局变量注入）
    if (window.API_BASE_URL) {
        return window.API_BASE_URL;
    }
    
    // 动态检测：在生产环境中使用当前主机，在开发环境中使用localhost
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        return 'http://127.0.0.1:5000';
    } else {
        // 使用与当前页面相同的协议和主机，但尝试从后端获取正确的端口
        const protocol = window.location.protocol;
        const hostname = window.location.hostname;
        
        // 首先尝试当前页面的端口（如果有的话）
        if (window.location.port) {
            return `${protocol}//${hostname}:${window.location.port}`;
        }
        
        // 如果没有端口，根据协议使用默认端口
        const defaultPort = protocol === 'https:' ? '443' : '80';
        return `${protocol}//${hostname}:${defaultPort}`;
    }
};

// 初始化API基础URL（可能会被动态更新）
let API_BASE_URL = getApiBaseUrl();

// 从后端获取配置信息并更新API_BASE_URL
const initializeConfig = async () => {
    try {
        // 使用初始URL尝试获取配置
        const response = await fetch(`${API_BASE_URL}/get_config`);
        if (response.ok) {
            const config = await response.json();
            if (config.api_base_url) {
                API_BASE_URL = config.api_base_url;
                console.log('Updated API Base URL from backend config:', API_BASE_URL);
                return true;
            }
        }
    } catch (error) {
        console.warn('Failed to fetch config from backend, using default URL:', error);
    }
    
    console.log('Using default API Base URL:', API_BASE_URL);
    return false;
};

let backendMenu = []; // Store menu from backend
let backendMenuEditor = []; // Store menu from backend for editor
let orders = [];

// =================== 页面切换 ===================
toggleViewBtn.addEventListener('click', () => {
  isKitchenView = !isKitchenView;
  customerPage.classList.toggle('hidden', isKitchenView);
  kitchenPage.classList.toggle('hidden', !isKitchenView);
  toggleViewBtn.textContent = isKitchenView ? '点菜' : '后厨';

  if (isKitchenView) {
    renderOrders();
    renderMenuEditor();
  }
});

// =================== 顾客界面 ===================
function renderMenu(searchTerm = '') {
  // First get menu from backend
  fetch(`${API_BASE_URL}/get_menu`)
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then(menuData => {
      // Handle empty menu gracefully
      backendMenu = Array.isArray(menuData) ? menuData : [];
      
      // Then get current orders to show quantities
      return fetch(`${API_BASE_URL}/get_order?table=${TABLE_ID}`);
    })
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then(backendOrders => {
      // Handle empty orders gracefully
      const orders = Array.isArray(backendOrders) ? backendOrders : [];
      
      // Count quantities for each dish from backend data
      const quantities = {};
      orders.forEach(order => {
        const dishName = order.dish_name;
        quantities[dishName] = (quantities[dishName] || 0) + 1;
      });

      // Filter menu based on search term
      const filteredMenu = backendMenu.filter(item => isMatchingSearch(item, searchTerm));
      
      // Add search input if not exists
      if (!document.getElementById('menu-search')) {
        const searchFragment = templateManager.createSearchContainer('Search', searchTerm);
        const searchInput = searchFragment.querySelector('.search-input');
        searchInput.id = 'menu-search';
        
        const menuContainer = menuList.parentNode;
        menuContainer.insertBefore(searchFragment, menuList);
        
        // Add search event listener
        searchInput.addEventListener('input', (e) => {
          renderMenu(e.target.value);
        });
      }

      // Render filtered menu with current quantities
      menuList.innerHTML = '';
      
      // Handle empty menu case
      if (backendMenu.length === 0) {
        const emptyMenuDiv = templateManager.createDiv('empty-menu', '菜单暂时为空，请联系管理员添加菜品');
        menuList.appendChild(emptyMenuDiv);
        return;
      }
      
      if (filteredMenu.length === 0 && searchTerm.trim()) {
        const noResultsDiv = templateManager.createDiv('no-results', '未找到匹配的菜品');
        menuList.appendChild(noResultsDiv);
        return;
      }
      
      filteredMenu.forEach((item, index) => {
        const quantity = quantities[item.dish_name] || 0;
        const menuItemFragment = templateManager.createMenuItem(item, quantity, searchTerm);
        menuList.appendChild(menuItemFragment);
      });
      
      // Show search results count
      if (searchTerm.trim()) {
        const countDiv = templateManager.createDiv('search-results-count', `找到 ${filteredMenu.length} 个匹配的菜品`);
        menuList.insertBefore(countDiv, menuList.firstChild);
      }
    })
    .catch(error => {
      console.error('Error fetching menu or orders:', error);
      // Fallback: show error message
      const errorDiv = templateManager.createDiv('error-message', '加载菜单失败，请检查网络连接或稍后重试');
      menuList.innerHTML = '';
      menuList.appendChild(errorDiv);
    });
}

function renderCustomerOrders() {
  // Get orders from backend for customer view
  fetch(`${API_BASE_URL}/get_order?table=${TABLE_ID}`)
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then(backendOrders => {
      console.log('Customer Orders data:', backendOrders);
      
      // Handle empty orders gracefully
      const orders = Array.isArray(backendOrders) ? backendOrders : [];
      
      customerOrderList.innerHTML = '';
      
      if (orders.length === 0) {
        customerOrderList.textContent = '暂无订单';
        return;
      }

      // Add header
      const headerFragment = templateManager.createOrderHeader();
      customerOrderList.appendChild(headerFragment);

      // Group orders by dish name and count quantities
      const orderSummary = {};
      orders.forEach(order => {
        const dishName = order.dish_name;
        if (orderSummary[dishName]) {
          orderSummary[dishName].quantity += 1;
        } else {
          orderSummary[dishName] = {
            dish_name: order.dish_name,
            dish_price: order.dish_price,
            dish_description: order.dish_description,
            dish_category: order.dish_category,
            quantity: 1
          };
        }
      });

      // Display orders grouped by dish
      Object.values(orderSummary).forEach((orderItem, index) => {
        const orderItemFragment = templateManager.createOrderItem(orderItem, index);
        customerOrderList.appendChild(orderItemFragment);
      });

      // Show total
      const total = orders.reduce((sum, order) => sum + order.dish_price, 0);
      const totalDiv = templateManager.createDiv('order-total');
      totalDiv.innerHTML = `<strong>总计: ￥${total.toFixed(2)}</strong>`;
      customerOrderList.appendChild(totalDiv);
    })
    .catch(error => {
      console.error('Error fetching customer orders:', error);
      const errorDiv = templateManager.createDiv('error-message', '加载订单失败，请检查网络连接或稍后重试');
      customerOrderList.innerHTML = '';
      customerOrderList.appendChild(errorDiv);
    });
}

    

window.addDish = function (dishName) {
  // Send add request to backend
  const operation = "add";
  const dish_name = dishName;
  
  fetch(`${API_BASE_URL}/update_order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      table: TABLE_ID, 
      operation: operation, 
      dish_name: dish_name 
    })
  })
  .then(res => res.json())
  .then(data => {
    console.log('Add dish response:', data);
    console.log(JSON.stringify(data, null, 2));
    // Re-render menu to update quantity display from backend
    renderMenu();
    renderCustomerOrders();
  })
  .catch(error => {
    console.error('Error adding dish:', error);
  });
}

window.removeDish = function (dishName) {
  // Send remove request to backend
  const operation = "rm";
  const dish_name = dishName;
  
  fetch(`${API_BASE_URL}/update_order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      table: TABLE_ID, 
      operation: operation, 
      dish_name: dish_name 
    })
  })
  .then(res => res.json())
  .then(data => {
    console.log('Remove dish response:', data);
    console.log(JSON.stringify(data, null, 2));
    // Re-render menu to update quantity display from backend
    renderMenu();
    renderCustomerOrders();
  })
  .catch(error => {
    console.error('Error removing dish:', error);
  });
}

window.orderDish = function (dishId) {
  const dish = sampleMenu.find(d => d.id === dishId);
  if (dish) {
    orders.push(dish);

    // send order to backend
    const operation = "add";
    const dish_name = dish.name;
    
    fetch(`${API_BASE_URL}/update_order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        table: TABLE_ID, 
        operation: operation, 
        dish_name: dish_name 
      })
    })
    .then(res => res.json())
    .then(data => {
      console.log('Update order response:', data);
      console.log(JSON.stringify(data, null, 2));
    })
    .catch(error => {
      console.error('Error updating order:', error);
    });

    alert(`已点：${dish.name}`);
  }
}

// =================== 后厨界面 ===================
function renderOrders() {
  // Get orders from backend
  fetch(`${API_BASE_URL}/get_order?table=${TABLE_ID}`)
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then(backendOrders => {
      console.log('Orders data:', backendOrders);
      
      // Handle empty orders gracefully
      const orders = Array.isArray(backendOrders) ? backendOrders : [];
      
      orderList.innerHTML = '';
      
      if (orders.length === 0) {
        orderList.textContent = '暂无订单';
        return;
      }

      // Add header
      const headerFragment = templateManager.createOrderHeader();
      orderList.appendChild(headerFragment);

      // Group orders by dish name and count quantities
      const orderSummary = {};
      orders.forEach(order => {
        const dishName = order.dish_name;
        if (orderSummary[dishName]) {
          orderSummary[dishName].quantity += 1;
        } else {
          orderSummary[dishName] = {
            dish_name: order.dish_name,
            dish_price: order.dish_price,
            dish_description: order.dish_description,
            dish_category: order.dish_category,
            quantity: 1
          };
        }
      });

      // Display orders grouped by dish
      Object.values(orderSummary).forEach((orderItem, index) => {
        const orderItemFragment = templateManager.createOrderItem(orderItem, index);
        orderList.appendChild(orderItemFragment);
      });

      // Show total
      const total = orders.reduce((sum, order) => sum + order.dish_price, 0);
      const totalDiv = templateManager.createDiv('order-total');
      totalDiv.innerHTML = `<strong>总计: ￥${total.toFixed(2)}</strong>`;
      orderList.appendChild(totalDiv);

      // Add complete order button
      const completeOrderDiv = templateManager.createDiv('complete-order-button');
      const completeBtn = templateManager.createButton('btn-success', '完成订单', completeOrder);
      completeOrderDiv.appendChild(completeBtn);
      orderList.appendChild(completeOrderDiv);
    })
    .catch(error => {
      console.error('Error fetching orders:', error);
      const errorDiv = templateManager.createDiv('error-message', '加载订单失败，请检查网络连接或稍后重试');
      orderList.innerHTML = '';
      orderList.appendChild(errorDiv);
    });
}

function renderMenuEditor(searchTerm = '', forceRefresh = false) {
  // Only fetch from backend if we don't have the data yet or need to refresh
  if (backendMenuEditor.length === 0 || forceRefresh) {
    // Get menu from backend for editing
    fetch(`${API_BASE_URL}/get_menu`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(menuData => {
        // Handle empty menu gracefully
        backendMenuEditor = Array.isArray(menuData) ? menuData : [];
        renderMenuEditorWithData(searchTerm);
      })
      .catch(error => {
        console.error('Error fetching menu for editing:', error);
        const errorDiv = templateManager.createDiv('error-message', '加载菜单编辑失败，请检查网络连接或稍后重试');
        menuEditor.innerHTML = '';
        menuEditor.appendChild(errorDiv);
      });
  } else {
    // Use cached data for faster search
    renderMenuEditorWithData(searchTerm);
  }
}

function renderMenuEditorWithData(searchTerm = '') {
  // Store current cursor position and focus state
  const existingSearchInput = document.getElementById('menu-editor-search');
  const cursorPosition = existingSearchInput ? existingSearchInput.selectionStart : 0;
  const hadFocus = existingSearchInput === document.activeElement;
  
  menuEditor.innerHTML = '';
  
  // Add the search input
  const searchFragment = templateManager.createSearchContainer('Search', searchTerm);
  const newSearchInput = searchFragment.querySelector('.search-input');
  newSearchInput.id = 'menu-editor-search';
  menuEditor.appendChild(searchFragment);
  
  // Restore focus and cursor position
  if (hadFocus) {
    newSearchInput.focus();
    newSearchInput.setSelectionRange(cursorPosition, cursorPosition);
  }
  
  // Add search event listener - immediate response for local search
  newSearchInput.addEventListener('input', (e) => {
    renderMenuEditorWithData(e.target.value);
  });
  
  // Add the management buttons
  const buttonsFragment = templateManager.createManagementButtons();
  menuEditor.appendChild(buttonsFragment);
  
  // Handle empty menu case
  if (backendMenuEditor.length === 0) {
    const emptyMenuDiv = templateManager.createDiv('empty-menu-editor', '菜单暂时为空，请点击"+ 添加菜品"来添加新菜品');
    menuEditor.appendChild(emptyMenuDiv);
    return;
  }
  
  // Filter menu based on search term using cached data
  const filteredMenu = backendMenuEditor.filter(item => isMatchingSearch(item, searchTerm));
  
  // Show search results count
  if (searchTerm.trim()) {
    const countDiv = templateManager.createDiv('search-results-count', `找到 ${filteredMenu.length} 个匹配的菜品`);
    menuEditor.appendChild(countDiv);
  }
  
  // Add table header for menu editing
  const headerFragment = templateManager.createMenuEditHeader();
  menuEditor.appendChild(headerFragment);
  
  if (filteredMenu.length === 0 && searchTerm.trim()) {
    const noResultDiv = templateManager.createDiv('no-results', '未找到匹配的菜品');
    menuEditor.appendChild(noResultDiv);
    return;
  }
  
  filteredMenu.forEach((item, index) => {
    const editItemFragment = templateManager.createMenuEditItem(item, searchTerm);
    menuEditor.appendChild(editItemFragment);
  });
}

window.addNewMenuItem = function () {
  // Hide other buttons when adding new item
  const editBtn = document.getElementById('edit-mode-btn');
  const deleteBtn = document.getElementById('delete-mode-btn');
  if (editBtn) editBtn.style.display = 'none';
  if (deleteBtn) deleteBtn.style.display = 'none';
  
  // Create a new empty row for adding menu item
  const newItemFragment = templateManager.createNewMenuItem();
  
  // Insert after the add button
  const addButton = menuEditor.querySelector('.management-buttons');
  addButton.insertAdjacentElement('afterend', newItemFragment.firstElementChild);
  
  // Focus on the first input
  document.getElementById('new-dish-name').focus();
  
  // Add image preview functionality
  const imageInput = document.getElementById('new-dish-image');
  imageInput.addEventListener('change', function(e) {
    handleImagePreview(e, 'new');
  });
}

// =================== 图片上传处理功能 ===================
window.handleImagePreview = function(event, prefix) {
  const file = event.target.files[0];
  const previewContainer = document.getElementById(`${prefix}-dish-image-preview`);
  const previewImg = document.getElementById(`${prefix}-dish-image-preview-img`);
  
  if (file) {
    // 验证文件类型
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      alert('请选择 JPG 或 PNG 格式的图片');
      event.target.value = '';
      return;
    }
    
    // 验证文件大小 (最大 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('图片文件大小不能超过 5MB');
      event.target.value = '';
      return;
    }
    
    // 显示预览
    const reader = new FileReader();
    reader.onload = function(e) {
      previewImg.src = e.target.result;
      previewContainer.style.display = 'flex';
    };
    reader.readAsDataURL(file);
  } else {
    previewContainer.style.display = 'none';
  }
}

window.clearImagePreview = function(prefix) {
  const imageInput = document.getElementById(`${prefix}-dish-image`);
  const previewContainer = document.getElementById(`${prefix}-dish-image-preview`);
  
  imageInput.value = '';
  previewContainer.style.display = 'none';
}

window.handleEditImagePreview = function(event, dishName) {
  const file = event.target.files[0];
  const previewContainer = document.querySelector(`.edit-image-preview-container[data-dish-name="${dishName}"]`);
  const previewImg = document.querySelector(`.edit-image-preview[data-dish-name="${dishName}"]`);
  
  if (file) {
    // 验证文件类型
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      alert('请选择 JPG 或 PNG 格式的图片');
      event.target.value = '';
      return;
    }
    
    // 验证文件大小 (最大 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('图片文件大小不能超过 5MB');
      event.target.value = '';
      return;
    }
    
    // 显示预览
    const reader = new FileReader();
    reader.onload = function(e) {
      previewImg.src = e.target.result;
      previewContainer.style.display = 'flex';
    };
    reader.readAsDataURL(file);
  } else {
    previewContainer.style.display = 'none';
  }
}

window.clearEditImagePreview = function(dishName) {
  const imageInput = document.querySelector(`.edit-image-input[data-dish-name="${dishName}"]`);
  const previewContainer = document.querySelector(`.edit-image-preview-container[data-dish-name="${dishName}"]`);
  
  if (imageInput) imageInput.value = '';
  if (previewContainer) previewContainer.style.display = 'none';
}

window.confirmAddMenuItem = function () {
  const dishName = document.getElementById('new-dish-name').value.trim();
  const dishPrice = document.getElementById('new-dish-price').value;
  const dishDescription = document.getElementById('new-dish-description').value.trim();
  const dishCategory = document.getElementById('new-dish-category').value.trim();
  const dishSoldOut = document.getElementById('new-dish-sold-out').checked;
  const dishImage = document.getElementById('new-dish-image').files[0];
  const errorDiv = document.getElementById('validation-error');
  
  // Validation
  const errors = [];
  
  if (!dishName) {
    errors.push('菜品名称不能为空');
  } else if (dishName.length > 50) {
    errors.push('菜品名称不能超过50个字符');
  }
  
  if (!dishPrice || isNaN(dishPrice)) {
    errors.push('价格必须是有效数字');
  } else if (parseFloat(dishPrice) < 0) {
    errors.push('价格不能为负数');
  }
  
  if (dishDescription.length > 200) {
    errors.push('菜品描述不能超过200个字符');
  }
  
  if (dishCategory.length > 50) {
    errors.push('菜品分类不能超过50个字符');
  }
  
  if (errors.length > 0) {
    errorDiv.style.display = 'block';
    errorDiv.textContent = errors.join('; ');
    return;
  }
  
  // If validation passes, send to backend
  const formData = new FormData();
  formData.append('operation', 'add');
  formData.append('dish_name', dishName);
  formData.append('dish_price', dishPrice);
  formData.append('dish_description', dishDescription);
  formData.append('dish_category', dishCategory);
  formData.append('dish_sold_out', dishSoldOut.toString());
  
  // Add image if selected
  if (dishImage) {
    formData.append('dish_picture', dishImage);
  }
  
  fetch(`${API_BASE_URL}/update_menu`, {
    method: 'POST',
    body: formData
  })
  .then(res => {
    if (!res.ok) {
      return res.json().then(data => {
        throw new Error(data.message || `HTTP error! status: ${res.status}`);
      });
    }
    return res.json();
  })
  .then(data => {
    console.log('Add menu item response:', data);
    // Remove the new item form
    const newItemDiv = document.querySelector('.new-menu-item');
    if (newItemDiv) {
      newItemDiv.remove();
    }
    
    // Show other buttons again
    const editBtn = document.getElementById('edit-mode-btn');
    const deleteBtn = document.getElementById('delete-mode-btn');
    if (editBtn) editBtn.style.display = 'inline-block';
    if (deleteBtn) deleteBtn.style.display = 'inline-block';
    
    // Refresh the menu editor and customer menu (force refresh from backend)
    backendMenuEditor = []; // Clear cache to force refresh
    backendMenu = []; // Clear cache to force refresh
    renderMenuEditor('', true); // Force refresh
    renderMenu();
    alert('菜品添加成功！');
  })
  .catch(error => {
    console.error('Error adding menu item:', error);
    errorDiv.style.display = 'block';
    
    // 检查是否是字符编码错误
    if (error.message && error.message.includes('Incorrect string value')) {
      errorDiv.textContent = '添加菜品失败：数据库字符编码错误。请检查菜品名称、描述等是否包含特殊字符，或联系技术支持。';
    } else {
      errorDiv.textContent = '添加菜品失败：' + (error.message || '请检查网络连接');
    }
  });
}

window.cancelAddMenuItem = function () {
  const newItemDiv = document.querySelector('.new-menu-item');
  if (newItemDiv) {
    newItemDiv.remove();
  }
  
  // Show other buttons again
  const editBtn = document.getElementById('edit-mode-btn');
  const deleteBtn = document.getElementById('delete-mode-btn');
  if (editBtn) editBtn.style.display = 'inline-block';
  if (deleteBtn) deleteBtn.style.display = 'inline-block';
}

let isDeleteMode = false;
let isEditMode = false;
let currentEditingDish = null;

window.toggleEditMode = function () {
  if (isEditMode) {
    // 当前在编辑模式，取消编辑模式
    isEditMode = false;
    currentEditingDish = null;
    const editBtn = document.getElementById('edit-mode-btn');
    const confirmEditBtn = document.getElementById('confirm-edit-btn');
    const editCheckboxes = document.querySelectorAll('.edit-checkbox');
    
    editBtn.textContent = '编辑菜品';
    editBtn.className = 'btn-warning';
    if (confirmEditBtn) {
      confirmEditBtn.remove();
    }
    
    // Show other buttons again
    const addBtn = document.querySelector('button[onclick="addNewMenuItem()"]');
    const deleteBtn = document.getElementById('delete-mode-btn');
    if (addBtn) addBtn.style.display = 'inline-block';
    if (deleteBtn) deleteBtn.style.display = 'inline-block';
    
    // 隐藏编辑复选框并重置所有输入框为只读
    editCheckboxes.forEach(checkbox => {
      checkbox.style.display = 'none';
      checkbox.checked = false;
      
      const dishName = checkbox.getAttribute('data-dish-name');
      setInputsReadonly(dishName, true);
      
      // 隐藏图片上传区域并清除图片预览
      const imageSection = document.querySelector(`.edit-image-section[data-dish-name="${dishName}"]`);
      if (imageSection) {
        imageSection.style.display = 'none';
        // 清除图片选择和预览
        clearEditImagePreview(dishName);
      }
    });
  } else {
    // 切换到编辑模式
    isEditMode = true;
    const editBtn = document.getElementById('edit-mode-btn');
    const editCheckboxes = document.querySelectorAll('.edit-checkbox');
    
    // Hide other buttons
    const addBtn = document.querySelector('button[onclick="addNewMenuItem()"]');
    const deleteBtn = document.getElementById('delete-mode-btn');
    if (addBtn) addBtn.style.display = 'none';
    if (deleteBtn) deleteBtn.style.display = 'none';
    
    editBtn.textContent = '取消编辑';
    editBtn.className = 'btn-secondary';
    
    // 添加确认编辑按钮
    const confirmEditBtn = document.createElement('button');
    confirmEditBtn.id = 'confirm-edit-btn';
    confirmEditBtn.textContent = '确认编辑';
    confirmEditBtn.className = 'btn-success';
    confirmEditBtn.style.marginLeft = '10px';
    confirmEditBtn.onclick = confirmEditMenuItem;
    
    editBtn.parentNode.appendChild(confirmEditBtn);
    
    editCheckboxes.forEach(checkbox => {
      checkbox.style.display = 'block';
      checkbox.checked = false;
    });
  }
}

window.selectItemForEdit = function (dishName) {
  const editCheckboxes = document.querySelectorAll('.edit-checkbox');
  const selectedCheckbox = document.querySelector(`input.edit-checkbox[data-dish-name="${dishName}"]`);
  
  if (selectedCheckbox.checked) {
    // 选中当前项目，取消选中其他项目并禁用它们
    currentEditingDish = dishName;
    editCheckboxes.forEach(checkbox => {
      if (checkbox.getAttribute('data-dish-name') !== dishName) {
        checkbox.checked = false;
        checkbox.disabled = true;
        setInputsReadonly(checkbox.getAttribute('data-dish-name'), true);
        // 隐藏其他项目的图片上传区域
        const otherImageSection = document.querySelector(`.edit-image-section[data-dish-name="${checkbox.getAttribute('data-dish-name')}"]`);
        if (otherImageSection) {
          otherImageSection.style.display = 'none';
        }
      }
    });
    // 使当前项目可编辑
    setInputsReadonly(dishName, false);
    // 显示图片上传区域
    const imageSection = document.querySelector(`.edit-image-section[data-dish-name="${dishName}"]`);
    if (imageSection) {
      imageSection.style.display = 'block';
      // 添加图片预览事件监听器
      const imageInput = imageSection.querySelector('.edit-image-input');
      if (imageInput && !imageInput.hasAttribute('data-listener-added')) {
        imageInput.addEventListener('change', function(e) {
          handleEditImagePreview(e, dishName);
        });
        imageInput.setAttribute('data-listener-added', 'true');
      }
    }
  } else {
    // 取消选中当前项目，恢复所有复选框的可用状态
    currentEditingDish = null;
    editCheckboxes.forEach(checkbox => {
      checkbox.disabled = false;
      setInputsReadonly(checkbox.getAttribute('data-dish-name'), true);
      // 隐藏所有图片上传区域并清除图片预览
      const imageSection = document.querySelector(`.edit-image-section[data-dish-name="${checkbox.getAttribute('data-dish-name')}"]`);
      if (imageSection) {
        imageSection.style.display = 'none';
        // 清除图片选择和预览
        clearEditImagePreview(checkbox.getAttribute('data-dish-name'));
      }
    });
  }
}

function setInputsReadonly(dishName, readonly) {
  const nameInput = document.querySelector(`input.dish-name-input[data-dish-name="${dishName}"]`);
  const priceInput = document.querySelector(`input.dish-price-input[data-dish-name="${dishName}"]`);
  const descInput = document.querySelector(`input.dish-description-input[data-dish-name="${dishName}"]`);
  const categoryInput = document.querySelector(`input.dish-category-input[data-dish-name="${dishName}"]`);
  const soldoutInput = document.querySelector(`input.dish-soldout-input[data-dish-name="${dishName}"]`);
  
  if (nameInput) nameInput.readOnly = readonly;
  if (priceInput) priceInput.readOnly = readonly;
  if (descInput) descInput.readOnly = readonly;
  if (categoryInput) categoryInput.readOnly = readonly;
  if (soldoutInput) soldoutInput.disabled = readonly;
  
  // CSS类已经处理了readonly样式，不需要手动设置背景色
}

window.confirmEditMenuItem = function () {
  if (!currentEditingDish) {
    alert('请选择要编辑的菜品');
    return;
  }
  
  const dishName = currentEditingDish;
  const nameInput = document.querySelector(`input.dish-name-input[data-dish-name="${dishName}"]`);
  const priceInput = document.querySelector(`input.dish-price-input[data-dish-name="${dishName}"]`);
  const descInput = document.querySelector(`input.dish-description-input[data-dish-name="${dishName}"]`);
  const categoryInput = document.querySelector(`input.dish-category-input[data-dish-name="${dishName}"]`);
  const soldoutInput = document.querySelector(`input.dish-soldout-input[data-dish-name="${dishName}"]`);
  
  const newName = nameInput.value.trim();
  const newPrice = priceInput.value;
  const newDesc = descInput.value.trim();
  const newCategory = categoryInput.value.trim();
  const newSoldOut = soldoutInput.checked;
  const newImage = document.querySelector(`.edit-image-input[data-dish-name="${dishName}"]`).files[0];
  
  // 验证
  const errors = [];
  if (!newName) {
    errors.push('菜品名称不能为空');
  } else if (newName.length > 50) {
    errors.push('菜品名称不能超过50个字符');
  }
  
  if (!newPrice || isNaN(newPrice)) {
    errors.push('价格必须是有效数字');
  } else if (parseFloat(newPrice) < 0) {
    errors.push('价格不能为负数');
  }
  
  if (newDesc.length > 200) {
    errors.push('菜品描述不能超过200个字符');
  }
  
  if (newCategory.length > 50) {
    errors.push('菜品分类不能超过50个字符');
  }
  
  if (errors.length > 0) {
    alert(errors.join('\n'));
    return;
  }
  
  // 确认编辑
  const imageInfo = newImage ? `\n图片: 已选择新图片 (${newImage.name})` : '\n图片: 保持原有图片';
  const confirmMessage = `确定要更新菜品"${dishName}"吗？\n\n新信息：\n名称: ${newName}\n价格: ￥${newPrice}\n描述: ${newDesc}\n分类: ${newCategory}\n售完: ${newSoldOut ? '是' : '否'}${imageInfo}`;
  
  if (confirm(confirmMessage)) {
    // 先删除原菜品
    const deleteFormData = new FormData();
    deleteFormData.append('operation', 'rm');
    deleteFormData.append('dish_name', dishName);
    
    fetch(`${API_BASE_URL}/update_menu`, {
      method: 'POST',
      body: deleteFormData
    })
    .then(res => res.json())
    .then(data => {
      console.log('Delete original dish response:', data);
      
      // 然后添加新菜品
      const addFormData = new FormData();
      addFormData.append('operation', 'add');
      addFormData.append('dish_name', newName);
      addFormData.append('dish_price', newPrice);
      addFormData.append('dish_description', newDesc);
      addFormData.append('dish_category', newCategory);
      addFormData.append('dish_sold_out', newSoldOut.toString());
      
      // 添加图片（如果有选择新图片）
      if (newImage) {
        addFormData.append('dish_picture', newImage);
      }
      
      return fetch(`${API_BASE_URL}/update_menu`, {
        method: 'POST',
        body: addFormData
      });
    })
    .then(res => res.json())
    .then(data => {
      console.log('Add updated dish response:', data);
      
      // 退出编辑模式
      isEditMode = false;
      currentEditingDish = null;
      const editBtn = document.getElementById('edit-mode-btn');
      const confirmEditBtn = document.getElementById('confirm-edit-btn');
      
      editBtn.textContent = '编辑菜品';
      editBtn.className = 'btn-warning';
      if (confirmEditBtn) {
        confirmEditBtn.remove();
      }
      
      // 刷新菜单 (force refresh from backend)
      backendMenuEditor = []; // Clear cache to force refresh
      backendMenu = []; // Clear cache to force refresh
      renderMenuEditor('', true); // Force refresh
      renderMenu();
      renderCustomerOrders();
      alert('菜品编辑成功！');
    })
    .catch(error => {
      console.error('Error editing menu item:', error);
      alert('编辑菜品失败，请检查网络连接');
    });
  }
}

window.toggleDeleteMode = function () {
  if (isDeleteMode) {
    // 当前在删除模式，取消删除模式
    isDeleteMode = false;
    const deleteBtn = document.getElementById('delete-mode-btn');
    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    const checkboxes = document.querySelectorAll('.delete-checkbox');
    
    deleteBtn.textContent = '- 删除菜品';
    deleteBtn.className = 'btn-secondary';
    if (confirmDeleteBtn) {
      confirmDeleteBtn.remove();
    }
    
    // Show other buttons again
    const addBtn = document.querySelector('button[onclick="addNewMenuItem()"]');
    const editBtn = document.getElementById('edit-mode-btn');
    if (addBtn) addBtn.style.display = 'inline-block';
    if (editBtn) editBtn.style.display = 'inline-block';
    
    checkboxes.forEach(checkbox => {
      checkbox.style.display = 'none';
      checkbox.checked = false;
    });
  } else {
    // 切换到删除模式
    isDeleteMode = true;
    const deleteBtn = document.getElementById('delete-mode-btn');
    const checkboxes = document.querySelectorAll('.delete-checkbox');
    
    // Hide other buttons
    const addBtn = document.querySelector('button[onclick="addNewMenuItem()"]');
    const editBtn = document.getElementById('edit-mode-btn');
    if (addBtn) addBtn.style.display = 'none';
    if (editBtn) editBtn.style.display = 'none';
    
    deleteBtn.textContent = '取消';
    deleteBtn.className = 'btn-secondary';
    
    // 添加确认删除按钮
    const confirmDeleteBtn = document.createElement('button');
    confirmDeleteBtn.id = 'confirm-delete-btn';
    confirmDeleteBtn.textContent = '确认删除选中菜品';
    confirmDeleteBtn.className = 'btn-danger';
    confirmDeleteBtn.style.marginLeft = '10px';
    confirmDeleteBtn.onclick = confirmDeleteSelected;
    
    deleteBtn.parentNode.appendChild(confirmDeleteBtn);
    
    checkboxes.forEach(checkbox => {
      checkbox.style.display = 'block';
      checkbox.checked = false;
    });
  }
}

window.confirmDeleteSelected = function () {
  const selectedCheckboxes = document.querySelectorAll('.delete-checkbox:checked');
  const selectedDishes = Array.from(selectedCheckboxes).map(cb => cb.getAttribute('data-dish-name'));
  
  if (selectedDishes.length === 0) {
    alert('请选择要删除的菜品');
    return;
  }
  
  const confirmMessage = `确定要删除以下菜品吗？\n${selectedDishes.join('\n')}`;
  if (!confirm(confirmMessage)) {
    return;
  }
  
  // 依次删除选中的菜品
  let deletedCount = 0;
  const totalCount = selectedDishes.length;
  
  selectedDishes.forEach(dishName => {
    const formData = new FormData();
    formData.append('operation', 'rm');
    formData.append('dish_name', dishName);
    
    fetch(`${API_BASE_URL}/update_menu`, {
      method: 'POST',
      body: formData
    })
    .then(res => res.json())
    .then(data => {
      console.log('Delete menu item response:', data);
      deletedCount++;
      
      // 如果所有菜品都删除完成
      if (deletedCount === totalCount) {
        // 退出删除模式
        isDeleteMode = false;
        const deleteBtn = document.getElementById('delete-mode-btn');
        const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
        
        deleteBtn.textContent = '- 删除菜品';
        deleteBtn.className = 'btn-secondary';
        if (confirmDeleteBtn) {
          confirmDeleteBtn.remove();
        }
        
        // 刷新菜单 (force refresh from backend)
        backendMenuEditor = []; // Clear cache to force refresh
        backendMenu = []; // Clear cache to force refresh
        renderMenuEditor('', true); // Force refresh
        renderMenu();
        alert(`成功删除 ${totalCount} 个菜品！`);
      }
    })
    .catch(error => {
      console.error('Error deleting menu item:', error);
        alert(`删除菜品 "${dishName}" 失败`);
    });
  });
}

window.completeOrder = function () {
  // First get current orders to show in confirmation
  fetch(`${API_BASE_URL}/get_order?table=${TABLE_ID}`)
    .then(res => res.json())
    .then(backendOrders => {
      if (backendOrders.length === 0) {
        alert('当前没有订单需要完成');
        return;
      }

      // Group orders for confirmation message
      const orderSummary = {};
      backendOrders.forEach(order => {
        const dishName = order.dish_name;
        if (orderSummary[dishName]) {
          orderSummary[dishName].quantity += 1;
        } else {
          orderSummary[dishName] = {
            dish_name: order.dish_name,
            dish_price: order.dish_price,
            quantity: 1
          };
        }
      });

      // Create confirmation message
      let confirmMessage = '确定要完成以下订单吗？\n\n';
      Object.values(orderSummary).forEach(item => {
        confirmMessage += `${item.dish_name} x${item.quantity} - ￥${(item.dish_price * item.quantity).toFixed(2)}\n`;
      });
      
      const total = backendOrders.reduce((sum, order) => sum + order.dish_price, 0);
      confirmMessage += `\n总计: ￥${total.toFixed(2)}`;

      if (confirm(confirmMessage)) {
        // Send check out request
        fetch(`${API_BASE_URL}/check_out?table=${TABLE_ID}`)
          .then(res => res.json())
          .then(data => {
            console.log('Complete order response:', data);
            alert('订单已完成！');
            
            // Refresh both kitchen and customer views
            renderOrders();
            renderMenu();
            renderCustomerOrders();
          })
          .catch(error => {
            console.error('Error completing order:', error);
            alert('完成订单失败，请检查网络连接');
          });
      }
    })
    .catch(error => {
      console.error('Error fetching orders for completion:', error);
      alert('获取订单信息失败，请检查网络连接');
    });
}

// =================== 图片查看功能 ===================
window.showLargeImage = function(imagePath, dishName) {
  const fragment = templateManager.createLargeImage(imagePath, dishName);
  const overlay = fragment.querySelector('.image-overlay');
  
  // Add to body
  document.body.appendChild(fragment);
  
  // Animate in
  setTimeout(() => overlay.classList.add('show'), 10);
}

window.closeLargeImage = function() {
  const overlay = document.querySelector('.image-overlay');
  if (overlay) {
    overlay.classList.remove('show');
    setTimeout(() => overlay.remove(), 300);
  }
}

// 初始化应用
const initializeApp = async () => {
    // 先获取后端配置
    await initializeConfig();
    
    // 然后初始化页面
    renderMenu();
    renderCustomerOrders();
};

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}