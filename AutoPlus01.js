const { random_mode,min_time,max_time,times,height,fast,others } = hamibot.env;

// 配置参数
const config = {
    // 刷视频次数
    swipeCount: times,
    
    // 等待时间配置
    waitTime: {
        // 固定等待时间（毫秒）
        fixed: min_time,
        
        // 随机等待时间范围（毫秒）
        random: {
            min: min_time,
            max: max_time
        },
        
        // 使用模式：'fixed' 或 'random'
        mode: random_mode
    },
    
    // 滑动配置
    swipe: {
        // 滑动距离（屏幕高度的百分比）
        distance: height/100.0,
        
        // 滑动持续时间（毫秒）
        duration: fast
    }
};

// 主函数
function main() {
    // 显示脚本信息
    showScriptInfo();
    
    // 请求无障碍权限
    requestAccessibility();
    
    // 等待用户准备
    waitForUserReady();
    
    // 开始自动刷视频
    autoSwipeVideos();
}

// 显示脚本信息
function showScriptInfo() {
    if(others.includes("no_window")){
      return
    }
    dialogs.alert("自动刷视频脚本", 
        `配置信息：
        刷视频次数：${config.swipeCount}次
        等待时间模式：${config.waitTime.mode === 'fixed' ? '固定时间' : '随机时间'}
        等待时间：${config.waitTime.mode === 'fixed' ? 
            config.waitTime.fixed + 'ms' : 
            config.waitTime.random.min + '-' + config.waitTime.random.max + 'ms'}
        滑动距离：${config.swipe.distance * 100}%屏幕高度`);
}

// 请求无障碍权限
function requestAccessibility() {
    if (!auto.service) {
        dialogs.alert("提示", "请开启无障碍服务");
        auto.waitFor();
    }
}

// 等待用户准备
function waitForUserReady() {
    if(others.includes("no_window")){
      return
    }
    dialogs.alert("准备开始", 
        "请确保已打开视频应用并进入视频页面\n点击确定后开始自动刷视频");
}

// 自动刷视频主逻辑
function autoSwipeVideos() {
    let currentCount = 0;
    
    // 显示开始信息
  	if(!others.includes("no_message")){
    	toast("开始自动刷视频...");
    }
    console.log("开始自动刷视频，总次数：" + config.swipeCount);
    
    while (currentCount < config.swipeCount) {
        try {
            currentCount++;
            
            // 显示当前进度
            showProgress(currentCount, config.swipeCount);
            
            // 执行滑动
            swipeUp(currentCount);
            
            // 等待指定时间
            waitForNextSwipe();
            
        } catch (error) {
            console.error("第" + currentCount + "次滑动出错：" + error.message);
            if(!others.includes("no_message")){  
            	toast("滑动出错，继续下一次");
            }
        }
    }
    
    // 完成提示
  	if(!others.includes("no_message")){
    	toast("自动刷视频完成！");
  	}
    if(others.includes("no_window")){
      return
    }
    dialogs.alert("完成", "已成功刷完" + config.swipeCount + "个视频");
}

// 显示进度
function showProgress(current, total) {
    const progress = Math.round((current / total) * 100);
  	if(!others.includes("no_message")){
    	toast(`进度：${current}/${total} (${progress}%)`);
  	}
    console.log(`进度：${current}/${total} (${progress}%)`);
}

// 向上滑动
function swipeUp(currentCount) {
    const screenHeight = device.height;
    const screenWidth = device.width;
    
    // 计算滑动起点和终点
    const startY = screenHeight * 0.8;  // 从屏幕80%位置开始
    const endY = screenHeight * 0.2;    // 滑动到屏幕20%位置
    const centerX = screenWidth * 0.5;  // 屏幕中心X坐标
    
    // 执行滑动
    swipe(centerX, startY, centerX, endY, config.swipe.duration);
    
    console.log(`执行第${currentCount}次滑动：(${centerX}, ${startY}) -> (${centerX}, ${endY})`);
}

// 等待下一次滑动
function waitForNextSwipe() {
    let waitTime;
    
    if (config.waitTime.mode === 'fixed') {
        waitTime = config.waitTime.fixed;
    } else {
        // 随机等待时间
        waitTime = random(config.waitTime.random.min, config.waitTime.random.max);
    }
    
    console.log(`等待 ${waitTime}ms 后进行下一次滑动`);
    sleep(waitTime);
}

// 工具函数：生成随机数
function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 启动脚本
main();
