/**
 * 품질관리 시스템 v3.5 - 헬퍼 함수
 * 날짜 형식 변환 등 공통 유틸리티
 * 
 * ✅ 최종 수정 - 2025-11-08
 */

// ========================================
// 날짜 형식 변환 Helper 함수
// ========================================

function formatDateFromSheet(dateValue) {
  try {
    if (!dateValue) return '';
    
    if (typeof dateValue === 'string') {
      return dateValue;
    }
    
    if (dateValue instanceof Date) {
      return Utilities.formatDate(dateValue, 'Asia/Seoul', 'yyyy/MM/dd');  // ⭐ 슬래시로 변경!
    }
    
    return String(dateValue);
    
  } catch (error) {
    Logger.log('날짜 포맷 변환 오류: ' + error);
    return '';
  }
}

function formatDateForDisplay(dateValue) {
  try {
    if (!dateValue) return '';
    
    if (typeof dateValue === 'string') {
      return dateValue;
    }
    
    if (dateValue instanceof Date) {
      return Utilities.formatDate(dateValue, 'Asia/Seoul', 'yyyy/MM/dd');  // ⭐ 슬래시로 변경!
    }
    
    return String(dateValue);
    
  } catch (error) {
    Logger.log('날짜 포맷 오류: ' + error);
    return '';
  }
}

function formatDateForWeb(dateValue) {
  try {
    if (!dateValue || dateValue === null || dateValue === undefined || dateValue === '') {
      return '';
    }
    
    var date;
    
    if (typeof dateValue === 'string') {
      var trimmed = dateValue.trim();
      if (trimmed === '') return '';
      
      // ⭐ yyyy-MM-dd 형식을 yyyy/MM/dd로 변경
      if (trimmed.match(/^\d{4}-\d{2}-\d{2}$/)) {
        var parts = trimmed.split('-');
        return parts[0] + '/' + parts[1] + '/' + parts[2];
      }
      
      date = new Date(trimmed);
    } 
    else if (dateValue instanceof Date) {
      date = dateValue;
    } 
    else {
      date = new Date(dateValue);
    }
    
    if (isNaN(date.getTime())) {
      Logger.log('⚠️ 잘못된 날짜 형식: ' + dateValue);
      return '';
    }
    
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    
    return year + '/' + month + '/' + day;  // ⭐ 슬래시로 변경!
    
  } catch (error) {
    Logger.log('❌ 날짜 변환 오류: ' + error + ' (입력값: ' + dateValue + ')');
    return '';
  }
}

// ========================================
// ⭐ 시트 접근 Helper 함수
// ========================================

/**
 * TP-101 업체등록 시트 가져오기
 */
function getTP101Sheet() {
  try {
    const ss = SpreadsheetApp.openById(TP101_SPREADSHEET_ID);
    const sheet = ss.getSheetByName(TP101_SHEET_NAME);
    
    if (!sheet) {
      throw new Error('시트를 찾을 수 없습니다: ' + TP101_SHEET_NAME);
    }
    
    return sheet;
  } catch (error) {
    Logger.log('❌ getTP101Sheet 오류: ' + error.toString());
    throw error;
  }
}

/**
 * 모듈별 스프레드시트 가져오기
 */
function getModuleSpreadsheet(moduleName) {
  try {
    let spreadsheetId;
    
    switch(moduleName) {
      case 'TP-101':
        spreadsheetId = TP101_SPREADSHEET_ID;
        break;
      case 'TP-201':
        spreadsheetId = TP201_SPREADSHEET_ID;
        break;
      case 'TP-301':
        spreadsheetId = TP301_SPREADSHEET_ID;
        break;
      case 'TP-401':
        spreadsheetId = TP401_SPREADSHEET_ID;
        break;
      default:
        throw new Error('알 수 없는 모듈: ' + moduleName);
    }
    
    return SpreadsheetApp.openById(spreadsheetId);
  } catch (error) {
    Logger.log('❌ getModuleSpreadsheet 오류: ' + error.toString());
    throw error;
  }
}

// ========================================
// ⭐ 업체명 로드 공통 함수
// ========================================

/**
 * TP-101 업체등록 시트에서 업체명 목록 가져오기
 * TP-101-03, TP-201-02, TP-601-01, TP-601-02에서 공통 사용
 */
function getCompanyNamesForTP10103() {
  try {
    Logger.log('=== getCompanyNamesForTP10103 시작 ===');
    
    const ss = SpreadsheetApp.openById(TP101_SPREADSHEET_ID);
    const sheet = ss.getSheetByName('업체등록');
    
    if (!sheet) {
      Logger.log('❌ 업체등록 시트를 찾을 수 없음');
      return [];
    }
    
    const lastRow = sheet.getLastRow();
    
    if (lastRow < 2) {
      Logger.log('⚠️ 데이터 없음');
      return [];
    }
    
    const dataRange = sheet.getRange(2, 1, lastRow - 1, 1);
    const values = dataRange.getValues();
    
    const names = values
      .map(row => String(row[0] || '').trim())
      .filter(name => name !== '');
    
    Logger.log('✅ 업체명 수: ' + names.length);
    return names;
    
  } catch (error) {
    Logger.log('❌ getCompanyNamesForTP10103 오류: ' + error.toString());
    return [];
  }
}
