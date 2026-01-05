
import { Solar, Lunar } from 'lunar-javascript';

/**
 * 精准计算八字排盘
 * @param dateStr 格式 YYYY-MM-DD
 * @param timeStr 格式 HH:mm
 * @param isLunar 是否为农历
 */
export const getBazi = (dateStr: string, timeStr: string, isLunar: boolean): string => {
  if (!dateStr) return '';
  
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = (timeStr || '12:00').split(':').map(Number);

  let solar: Solar;
  
  if (isLunar) {
    // 处理农历输入，假设不考虑闰月情况简化处理，实际lunar-javascript支持更复杂逻辑
    const lunar = Lunar.fromYmdHms(year, month, day, hour, minute, 0);
    solar = lunar.getSolar();
  } else {
    solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
  }

  const lunarObj = solar.getLunar();
  const bazi = lunarObj.getEightChar();

  return `${bazi.getYear()}年 ${bazi.getMonth()}月 ${bazi.getDay()}日 ${bazi.getTime()}时`;
};
