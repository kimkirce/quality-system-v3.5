function doGet(e) {
  return HtmlService.createTemplateFromFile('client/Index')
    .evaluate()
    .setTitle('품질관리 시스템 v3.5')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

function include(filename) {
  try {
    if (!filename) {
      return '';
    }
    
    // 공통 파일
    var commonFiles = ['common-styles', 'common-scripts', 'company-register', 'debug-test'];
    for (var i = 0; i < commonFiles.length; i++) {
      if (filename === commonFiles[i]) {
        return HtmlService.createHtmlOutputFromFile('client/common/' + filename).getContent();
      }
    }
    
    // 기본 파일
    var basicFiles = ['sidebar', 'dashboard', 'promptGenerator'];
    for (var j = 0; j < basicFiles.length; j++) {
      if (filename === basicFiles[j]) {
        return HtmlService.createHtmlOutputFromFile('client/' + filename).getContent();
      }
    }
    
    // TP 파일
    var tpMatch = filename.match(/\[TP-(\d+)[^\]]*\]/);
    if (tpMatch) {
      var tpNumber = tpMatch[1];
      return HtmlService.createHtmlOutputFromFile('client/tp' + tpNumber + '/' + filename).getContent();
    }
    
    return HtmlService.createHtmlOutputFromFile('client/' + filename).getContent();
    
  } catch (error) {
    return '<!-- Error: ' + filename + ' -->';
  }
}