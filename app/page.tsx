'use client';

import { useMemo, useState } from 'react';

type Stop = { time: string; title: string; detail?: string; map?: string };
type HotelInfo = { name: string; dates: string; priceJpy: string; priceThb: string; priceNote: string; taxJpy: string; taxThb: string; taxNote: string; parking: string; map: string };
type Day = { date: string; area: string; theme: string; hotel: string; stops: Stop[]; note?: string; map: string };

const days: Day[] = [
 {date:'17 FEB',area:'สนามบินคันไซ → โอซาก้า',theme:'เดินทางถึงญี่ปุ่น · คืนแรกที่โอซาก้า',hotel:'Hatago Inn Kansai Airport',map:'https://www.google.com/maps/dir/Kansai+International+Airport/Hatago+Inn+Kansai+Airport/',stops:[
  {time:'08:15',title:'ออกเดินทางจากกรุงเทพฯ',detail:'เวลาในแผนต้นทาง'},
  {time:'15:45',title:'ถึงสนามบินนานาชาติคันไซ (KIX)',detail:'รับกระเป๋าและผ่าน Immigration'},
  {time:'16:00–17:30',title:'รับรถเช่า Toyota',detail:'รับรถและเตรียมอุปกรณ์เดินทาง'},
  {time:'17:30–19:00',title:'ขับรถจาก KIX ไปยังโรงแรม',detail:'เส้นทางเข้าสู่ Osaka'},
  {time:'19:00 เป็นต้นไป',title:'เช็กอินและรับประทานอาหารเย็น',detail:'พัก Hatago Inn Kansai Airport'}
 ]},
 {date:'18 FEB',area:'มิโนะ → อาริมะออนเซ็น → โกเบ',theme:'ธรรมชาติและออนเซ็น',hotel:"Y's Hotel Amagasaki",map:'https://www.google.com/maps/dir/Osaka/Minoh+Park/Arima+Onsen/Y%27s+Hotel+Amagasaki/',stops:[
  {time:'07:30',title:'อาหารเช้า'},
  {time:'08:30',title:'ออกจาก Osaka ไป Minoo Park'},
  {time:'ประมาณ 09:30',title:'สวนมิโนะและน้ำตกมิโนะ (Minoo Park & Falls)',detail:'เดินเที่ยวธรรมชาติและน้ำตก',map:'https://maps.app.goo.gl/Zxrtx7jnDzZnheYu7'},
  {time:'11:30–12:30',title:'อาหารกลางวัน'},
  {time:'12:30',title:'เดินทางไป Arima Onsen',detail:'ในแผนระบุประมาณ 20 นาที / 13 กม.',map:'https://maps.app.goo.gl/S1dPNKf4WA2RCP8x6'},
  {time:'13:30–16:30',title:'เมืองอาริมะออนเซ็น (Arima Onsen)',detail:'เดินเมืองเก่า คาเฟ่ ของกิน และเลือกแช่ออนเซ็น'},
  {time:'16:30–18:00',title:'เดินทางไป Amagasaki และ Check-in'},
  {time:'เย็น',title:'Dinner Kobe',detail:'แผนแนะนำมื้อพิเศษ Kobe Beef / Teppanyaki'}
 ]},
 {date:'19 FEB',area:'โกเบ → เกียวโต · คิฟุเนะ → คุรามะ',theme:'ศาลเจ้าคิฟุเนะ + เขาคุรามะ + เมืองเก่าเกียวโต',hotel:'Loisir Hotel Kyoto Toji',map:'https://www.google.com/maps/dir/Y%27s+Hotel+Amagasaki/Kifune+Shrine/Kurama-dera/Loisir+Hotel+Kyoto+Toji/',stops:[
  {time:'07:00',title:'Breakfast และ Check-out จาก Kobe'},
  {time:'08:00',title:'ออกเดินทางไป Kyoto'},
  {time:'10:00',title:'ศาลเจ้าคิฟุเนะ (Kifune Shrine)',map:'https://maps.app.goo.gl/aFyiGFJtKZxGm1737'},
  {time:'11:00',title:'เดินเที่ยว Kifune'},
  {time:'11:30–12:00',title:'Lunch / Café'},
  {time:'12:30',title:'เดินทางไป Kurama',map:'https://maps.app.goo.gl/i56or3oMbCY7Bc9t9'},
  {time:'13:00–14:00',title:'เขาคุรามะและวัดคุรามะเดระ (Mt. Kurama / Kurama-dera)'},
  {time:'14:00–16:30',title:'เดินทางเข้า Kyoto และ Check-in'},
  {time:'17:00 เป็นต้นไป',title:'Sannenzaka / Higashiyama และ Dinner'}
 ],note:'แผนต้นทางแนะนำว่า หากหิมะหรือน้ำแข็งมาก ไม่ควรฝืนเส้นทางเดินเขา Kurama สามารถเที่ยว Kifune แล้วเปลี่ยนเป็นเที่ยวในเมือง Kyoto ได้'},
 {date:'20 FEB',area:'เกียวโต · ฮิงาชิยามะ',theme:'เกียวโตคลาสสิก',hotel:'Loisir Hotel Kyoto Toji',map:'https://www.google.com/maps/dir/Kiyomizu-dera/Sannenzaka/Ninenzaka/Higashiyama/Yasaka+Shrine/Gion/Hanamikoji/',stops:[
  {time:'07:30',title:'Breakfast'},
  {time:'08:30',title:'ออกจากโรงแรม'},
  {time:'09:00–11:00',title:'วัดน้ำใส (Kiyomizu-dera)',map:'https://maps.app.goo.gl/psNVdL3yheswgUNV6'},
  {time:'11:00–12:30',title:'ซันเนนซากะ / นินเนนซากะ',map:'https://maps.app.goo.gl/XN3u4gukfhHQybgg6'},
  {time:'12:30',title:'Lunch'},
  {time:'14:00',title:'เดินเที่ยวฮิงาชิยามะ',map:'https://maps.app.goo.gl/nFPfkvNWXYR3RWox6'},
  {time:'15:00',title:'ศาลเจ้ายาซากะ (Yasaka Shrine)',map:'https://maps.app.goo.gl/iGTAfG8rBeRbobP88'},
  {time:'16:00',title:'ย่านกิออน (Gion)'},
  {time:'17:00',title:'ถนนฮานามิโคจิ (Hanamikoji)'},
  {time:'18:00 เป็นต้นไป',title:'Dinner และกลับโรงแรม'}
 ]},
 {date:'21 FEB',area:'เกียวโต · ฟูชิมิอินาริ → คินคะคุจิ → โทจิ',theme:'แลนด์มาร์กสำคัญของเกียวโต',hotel:'Loisir Hotel Kyoto Toji',map:'https://www.google.com/maps/dir/Fushimi+Inari+Taisha/Kinkaku-ji/To-ji+Temple/',stops:[
  {time:'07:00',title:'Breakfast'},
  {time:'07:30',title:'ออกจากที่พัก'},
  {time:'08:00–10:00',title:'ศาลเจ้าฟูชิมิอินาริ (Fushimi Inari)',map:'https://maps.app.goo.gl/UAYG7WzVNu6WjNTZ8'},
  {time:'10:00–11:00',title:'เดินทาง'},
  {time:'11:00–12:30',title:'Lunch'},
  {time:'13:00–14:30',title:'วัดทองคินคะคุจิ (Kinkaku-ji)',map:'https://maps.app.goo.gl/4dMYorqmPCJyYbVq8'},
  {time:'15:00–16:30',title:'วัดโทจิ (Toji Temple)'},
  {time:'17:00',title:'กลับที่พักและพักผ่อน'},
 ],note:'Option ในแผน: หากมีเวลา อาจแวะ Nishiki Market'},
 {date:'22 FEB',area:'บิวะโกะวัลเลย์ · ชิงะ',theme:'วันเล่นหิมะและสกี',hotel:'Loisir Hotel Kyoto Toji',map:'https://www.google.com/maps/search/?api=1&query=Biwako+Valley+Parking+Gate+びわ湖バレイ駐車場ゲート',stops:[
  {time:'08:30–10:00',title:'เดินทางจาก Kyoto ไป Biwako Valley'},
  {time:'10:00–10:45',title:'จอดรถ แลกตั๋ว และเช่าอุปกรณ์'},
  {time:'10:45–12:30',title:'ขึ้นกระเช้า Ropeway และเล่นหิมะช่วงเช้า'},
  {time:'12:30–13:45',title:'Lunch บนเขา'},
  {time:'13:45–15:45',title:'เล่นหิมะช่วงบ่าย / ชมวิว'},
  {time:'15:45–16:30',title:'ลงกระเช้า คืนอุปกรณ์ และเตรียมกลับ'},
  {time:'16:30–18:00',title:'ขับรถกลับ Kyoto'}
 ],note:'จุด GPS ที่ระบุในภาคผนวกคือ “びわ湖バレイ駐車場ゲート” (Biwako Valley Parking Gate) พร้อมคำเตือนให้ปักหมุดลานจอดรถ ไม่ใช่จุดชมวิวบนยอดเขา'},
 {date:'23 FEB',area:'เกียวโต → ชิราคาวาโกะ → ทาคายาม่า',theme:'เดินทางสู่หมู่บ้านหิมะ',hotel:'Tabino Hotel Hida Takayama',map:'https://www.google.com/maps/dir/Loisir+Hotel+Kyoto+Toji/Hirugano+Kogen+Service+Area/Shirakawa-go/Tabino+Hotel+Hida+Takayama/',stops:[
  {time:'09:30–10:00',title:'Check-out Loisir Hotel Kyoto Toji และออกเดินทาง'},
  {time:'10:00–12:30',title:'ขับรถขึ้นทางด่วนมุ่งหน้าสู่ Gifu',detail:'แผนระบุช่วงแรกประมาณ 210 กม.'},
  {time:'12:30–13:30',title:'พักกลางวันที่ Hirugano Kogen Service Area'},
  {time:'13:30–14:15',title:'เดินทางไป Shirakawa-go',detail:'แผนระบุประมาณ 45 กม.'},
  {time:'14:15–16:30',title:'หมู่บ้านชิราคาวาโกะและจุดชมวิวปราสาทโอกิมาจิ'},
  {time:'16:30–17:20',title:'ขับรถเข้า Takayama',detail:'แผนระบุประมาณ 50 กม.'},
  {time:'17:20–18:30',title:'เช็กอินและเข้าพักที่ Tabino Hotel'},
  {time:'18:30–20:30',title:'Dinner · Hida Beef และกลับโรงแรม'}
 ]},
 {date:'24 FEB',area:'ทาคายาม่า · ชินโฮทากะ',theme:'ฮิดะทาคายาม่าและเทือกเขาเจแปนแอลป์',hotel:'Tabino Hotel Hida Takayama',map:'https://www.google.com/maps/dir/Miyagawa+Morning+Market/Shinhotaka+Ropeway/Sanmachi+Suji/Hida+Folk+Village/',stops:[
  {time:'08:30–09:30',title:'ตลาดเช้ามิยากาวะ (Miyagawa Morning Market)'},
  {time:'09:30–10:30',title:'ขับรถไป Shinhotaka Ropeway',detail:'แผนระบุประมาณ 48 กม.'},
  {time:'10:30–13:00',title:'กระเช้าชินโฮทากะ (Shinhotaka Ropeway) ชมวิวเทือกเขาเจแปนแอลป์'},
  {time:'13:00–14:00',title:'ขับรถกลับเข้าเมือง Takayama'},
  {time:'14:00–17:00',title:'ย่านเมืองเก่าซันมาจิซูจิ สะพานนากาบาชิ ทาคายาม่าจินยะ และหมู่บ้านพื้นเมืองฮิดะ'},
  {time:'17:00–19:30',title:'ชมไฟประดับฤดูหนาว Winter Hida Takayama Light-Up และรับประทานอาหารเย็น'},
  {time:'19:30–20:00',title:'กลับโรงแรมและพักผ่อน'}
 ]},
 {date:'25 FEB',area:'ทาคายาม่า → เกโระออนเซ็น → โอซาก้า',theme:'เดินทางกลับโอซาก้า · คืนรถเช่า',hotel:'Hotel Relief Namba Daikokuchou',map:'https://www.google.com/maps/dir/Takayama/Gero+Onsen/Toki+Premium+Outlets/Hotel+Relief+Namba+Daikokuchou/',stops:[
  {time:'08:30–10:00 น.',title:'เก็บสัมภาระ เช็กเอาต์ และแวะตลาดเช้ามิยากาวะ',detail:'ซื้อของฝากและชิมขนมพุดดิ้งท้องถิ่น'},
  {time:'10:00–11:00 น.',title:'ขับรถจากทาคายาม่าลงใต้สู่เมืองเกโระออนเซ็น',detail:'ใช้ทางหลวงหมายเลข 41 ระยะทางประมาณ 50 กม.'},
  {time:'11:00–13:00 น.',title:'เที่ยวเมืองเกโระออนเซ็น (Gero Onsen)',detail:'เดินเล่นย่านออนเซ็น แช่เท้าฟรีริมแม่น้ำ และชิมพุดดิ้งอุ่น ๆ'},
  {time:'13:00–16:30 น.',title:'แวะ Toki Premium Outlets และขับรถกลับโอซาก้า',detail:'ช่วงขับรถหลักประมาณ 255 กม. ใช้เวลาประมาณ 3.5 ชั่วโมง'},
  {time:'16:30–16:50 น.',title:'ถึงโอซาก้า ฝากกระเป๋าที่ Hotel Relief Namba Daikokuchou'},
  {time:'16:50–17:30 น.',title:'เติมน้ำมันและคืนรถเช่า Toyota',map:'https://maps.app.goo.gl/PaGb5jZCftbLF58P6'},
  {time:'18:15–19:15 น.',title:'เดินเล่นศาลเจ้านัมบะ ยาซากะ (Namba Yasaka Shrine)'},
  {time:'19:15–22:00 น.',title:'เดินเล่นโดทงโบริและชินไซบาชิ',detail:'เดินถ่ายรูปป้ายไฟและรับประทานอาหารค่ำ'}
 ]},
 {date:'26 FEB',area:'โอซาก้า · ปราสาทโอซาก้า → ชินเซไก → อุเมดะ',theme:'โอซาก้าเมืองเก่าและช้อปปิ้งส่งท้าย',hotel:'Hotel Relief Namba Daikokuchou',map:'https://www.google.com/maps/dir/Osaka+Castle/Shinsekai/Tsutenkaku/Kuromon+Market/Umeda+Sky+Building/',stops:[
  {time:'09:30–10:15 น.',title:'เดินทางจากย่านไดโคคุโจไปปราสาทโอซาก้า',detail:'ใช้รถไฟใต้ดิน Osaka Metro หรือรถประจำทาง'},
  {time:'10:15–12:15 น.',title:'เดินชมสวน ถ่ายรูปปราสาทโอซาก้า และเข้าชมนิทรรศการประวัติศาสตร์ด้านใน'},
  {time:'12:15–13:00 น.',title:'เดินทางไปย่านชินเซไก (Shinsekai)'},
  {time:'13:00–14:30 น.',title:'รับประทานอาหารกลางวันและเที่ยวหอคอยสึเทนคาคุ (Tsutenkaku)',detail:'แนะนำอาหารคุชิคัตสึ (Kushikatsu) ซึ่งเป็นอาหารขึ้นชื่อของย่านนี้'},
  {time:'14:30–16:30 น.',title:'เดินเล่นย่านนัมบะและตลาดคุโรมง (Kuromon Market)',detail:'เลือกซื้อของฝาก ขนม และเดินชมย่านการค้า'},
  {time:'16:30–20:30 น.',title:'เดินทางไปย่านอุเมดะ (Umeda / Osaka Station) เพื่อช้อปปิ้งส่งท้าย',detail:'เลือกเดินห้าง Lucua, Grand Front Osaka หรือ Hankyu และชมวิวที่ Umeda Sky Building'}
 ]},
 {date:'27 FEB',area:'โอซาก้า → สนามบินคันไซ → กรุงเทพฯ',theme:'เดินทางกลับประเทศไทย',hotel:'—',map:'https://www.google.com/maps/dir/Hotel+Relief+Namba+Daikokuchou/Nankai+Namba+Station/Kansai+International+Airport/',stops:[
  {time:'06:45–07:30',title:'Check-out จากโรงแรม'},
  {time:'07:30–07:50',title:'เดินทางไป Nankai Namba Station'},
  {time:'08:00–08:45',title:'รถไฟนันไคไปสนามบินนานาชาติคันไซ (KIX)'},
  {time:'08:45–10:15',title:'Check-in, โหลดกระเป๋า และผ่าน Security'},
  {time:'10:15–11:00',title:'Duty Free และเตรียมขึ้นเครื่อง'},
  {time:'11:00',title:'ออกเดินทางกลับกรุงเทพฯ'}
 ],note:'ไม่แสดงหมายเลขเที่ยวบินบนเว็บไซต์สาธารณะตามที่กำหนด'}
];

const hotels = [
 {dates:'17–18 FEB',name:'Hatago Inn Kansai Airport',nights:'1 คืน',place:'Osaka / Kansai Airport',url:'https://maps.app.goo.gl/as6Xy4gbka8qnb4r6'},
 {dates:'18–19 FEB',name:"Y's Hotel Amagasaki",nights:'1 คืน',place:'Amagasaki',url:'https://maps.app.goo.gl/5Z2Rc7gbk1f2SbUQ'},
 {dates:'19–23 FEB',name:'Loisir Hotel Kyoto Toji',nights:'4 คืน',place:'Kyoto · ไม่มีที่จอดรถของโรงแรม',url:'https://maps.app.goo.gl/kcieQNd8zdFfjLKA8'},
 {dates:'23–25 FEB',name:'Tabino Hotel Hida Takayama',nights:'2 คืน',place:'Takayama',url:'https://maps.app.goo.gl/2X91uW3xmSaD3FGi7'},
 {dates:'25–27 FEB',name:'Hotel Relief Namba Daikokuchou',nights:'2 คืน',place:'Osaka / Namba',url:'https://maps.app.goo.gl/5EaGwtMiqqveT8b66'}
];


const dailyHotels: (HotelInfo | null)[] = [
 {name:'Hatago Inn Kansai Airport',dates:'17–18 ก.พ. 2027 · 1 คืน',priceJpy:'ประมาณ ¥6,622',priceThb:'฿1,456.91',priceNote:'ราคาห้องตามเอกสารจอง ไม่รวมอาหารเช้า',taxJpy:'ประมาณ ¥400 รวม 2 คน',taxThb:'ประมาณ ฿88',taxNote:'คิดเบื้องต้น ¥200/คน/คืน อาจได้รับยกเว้นหากราคาห้องต่อคนต่ำกว่าเกณฑ์',parking:'มีลานจอดกลางแจ้งภายในโรงแรม 86 คัน ไม่จำกัดความสูง',map:'https://maps.app.goo.gl/as6Xy4gbka8qnb4r6'},
 {name:"Y's Hotel Amagasaki",dates:'18–19 ก.พ. 2027 · 1 คืน',priceJpy:'ประมาณ ¥8,529',priceThb:'฿1,876.44',priceNote:'ราคาห้องตามเอกสารจอง ไม่รวมอาหารเช้า',taxJpy:'ไม่มีภาษีตามเอกสารจอง',taxThb:'฿0',taxNote:'No Tax ในเอกสารจอง',parking:'มีที่จอดรถแบบลิฟต์อัตโนมัติ แต่จำกัดความสูง หากเป็นรถมินิแวนทรงสูงให้ใช้ลานกลางแจ้ง',map:'https://maps.app.goo.gl/5Z2Rc7gbk1f2SbUQ'},
 {name:'Loisir Hotel Kyoto Toji',dates:'19–22 ก.พ. 2027 · 3 คืน (ยอดจองทั้งช่วง)',priceJpy:'ประมาณ ¥30,109',priceThb:'฿6,623.97',priceNote:'ราคาห้องรวม 3 คืนตามเอกสารจอง ไม่รวมอาหารเช้า',taxJpy:'ประมาณ ¥2,400 รวม 2 คน',taxThb:'ประมาณ ฿528',taxNote:'ประเมินจาก ¥200/คน/คืน × 2 คน × 3 คืน',parking:'ไม่มีที่จอดรถของโรงแรม แนะนำตรวจสอบลานจอดแบบหยอดเหรียญใกล้สถานี Toji',map:'https://maps.app.goo.gl/kcieQNd8zdFfjLKA8'},
 {name:'Loisir Hotel Kyoto Toji',dates:'19–22 ก.พ. 2027 · ยอดจอง 3 คืน',priceJpy:'รวมช่วงเข้าพักประมาณ ¥30,109',priceThb:'รวมช่วงเข้าพัก ฿6,623.97',priceNote:'แสดงยอดจองทั้งช่วง 19–22 ก.พ. ไม่ใช่ราคาต่อคืน',taxJpy:'ประมาณ ¥2,400 รวม 2 คน',taxThb:'ประมาณ ฿528',taxNote:'ประเมินจาก ¥200/คน/คืน × 2 คน × 3 คืน',parking:'ไม่มีที่จอดรถของโรงแรม แนะนำตรวจสอบลานจอดแบบหยอดเหรียญใกล้สถานี Toji',map:'https://maps.app.goo.gl/kcieQNd8zdFfjLKA8'},
 {name:'Loisir Hotel Kyoto Toji',dates:'19–22 ก.พ. 2027 · ยอดจอง 3 คืน',priceJpy:'รวมช่วงเข้าพักประมาณ ¥30,109',priceThb:'รวมช่วงเข้าพัก ฿6,623.97',priceNote:'แสดงยอดจองทั้งช่วง 19–22 ก.พ. ไม่ใช่ราคาต่อคืน',taxJpy:'ประมาณ ¥2,400 รวม 2 คน',taxThb:'ประมาณ ฿528',taxNote:'ประเมินจาก ¥200/คน/คืน × 2 คน × 3 คืน',parking:'ไม่มีที่จอดรถของโรงแรม แนะนำตรวจสอบลานจอดแบบหยอดเหรียญใกล้สถานี Toji',map:'https://maps.app.goo.gl/kcieQNd8zdFfjLKA8'},
 {name:'Loisir Hotel Kyoto Toji',dates:'22–23 ก.พ. 2027 · 1 คืน',priceJpy:'ประมาณ ¥7,486',priceThb:'฿1,647.02',priceNote:'ราคาห้องตามเอกสารจอง ไม่รวมอาหารเช้า',taxJpy:'ประมาณ ¥800 รวม 2 คน',taxThb:'ประมาณ ฿176',taxNote:'ประเมินจาก ¥200/คน/คืน × 2 คน × 1 คืน',parking:'ไม่มีที่จอดรถของโรงแรม แนะนำตรวจสอบลานจอดแบบหยอดเหรียญใกล้สถานี Toji',map:'https://maps.app.goo.gl/kcieQNd8zdFfjLKA8'},
 {name:'Tabino Hotel Hida Takayama',dates:'23–25 ก.พ. 2027 · 2 คืน',priceJpy:'ประมาณ ¥15,797',priceThb:'฿3,475.40',priceNote:'ราคาห้องรวม 2 คืนตามเอกสารจอง ไม่รวมอาหารเช้า',taxJpy:'ประมาณ ¥400 รวม 2 คน',taxThb:'ประมาณ ฿88',taxNote:'¥100/คน/คืน × 2 คน × 2 คืน',parking:'มีลานจอดกลางแจ้งในโรงแรมประมาณ 65 คัน และมีจุดจอดฟรีหน้าโรงแรม (13-1 Matsunokimachi) พร้อมคูปองลดค่าจอดในเมือง 50%',map:'https://maps.app.goo.gl/2X91uW3xmSaD3FGi7'},
 {name:'Tabino Hotel Hida Takayama',dates:'23–25 ก.พ. 2027 · 2 คืน',priceJpy:'รวมช่วงเข้าพักประมาณ ¥15,797',priceThb:'รวมช่วงเข้าพัก ฿3,475.40',priceNote:'แสดงยอดจองทั้งช่วง 23–25 ก.พ. ไม่ใช่ราคาต่อคืน',taxJpy:'ประมาณ ¥400 รวม 2 คน',taxThb:'ประมาณ ฿88',taxNote:'¥100/คน/คืน × 2 คน × 2 คืน',parking:'มีลานจอดกลางแจ้งในโรงแรมประมาณ 65 คัน และมีจุดจอดฟรีหน้าโรงแรม (13-1 Matsunokimachi) พร้อมคูปองลดค่าจอดในเมือง 50%',map:'https://maps.app.goo.gl/2X91uW3xmSaD3FGi7'},
 {name:'Hotel Relief Namba Daikokuchou',dates:'25–27 ก.พ. 2027 · 2 คืน',priceJpy:'ประมาณ ¥15,747',priceThb:'฿3,464.32',priceNote:'ราคาห้องรวม 2 คืนตามเอกสารจอง รวมอาหารเช้า',taxJpy:'ประมาณ ¥800 รวม 2 คน',taxThb:'ประมาณ ฿176',taxNote:'คิดเบื้องต้น ¥200/คน/คืน อาจได้รับยกเว้นหากราคาห้องต่อคนต่ำกว่าเกณฑ์',parking:'ไม่มีที่จอดรถของโรงแรม ตามแผนฝากกระเป๋าแล้วนำรถไปคืนศูนย์เช่าในย่าน Daikokucho/Namba',map:'https://maps.app.goo.gl/5EaGwtMiqqveT8b66'},
 {name:'Hotel Relief Namba Daikokuchou',dates:'25–27 ก.พ. 2027 · 2 คืน',priceJpy:'รวมช่วงเข้าพักประมาณ ¥15,747',priceThb:'รวมช่วงเข้าพัก ฿3,464.32',priceNote:'แสดงยอดจองทั้งช่วง 25–27 ก.พ. ไม่ใช่ราคาต่อคืน',taxJpy:'ประมาณ ¥800 รวม 2 คน',taxThb:'ประมาณ ฿176',taxNote:'คิดเบื้องต้น ¥200/คน/คืน อาจได้รับยกเว้นหากราคาห้องต่อคนต่ำกว่าเกณฑ์',parking:'ไม่มีที่จอดรถของโรงแรม ตามแผนคืนรถเช่าวันที่ 25 ก.พ.',map:'https://maps.app.goo.gl/5EaGwtMiqqveT8b66'},
 {name:'Hotel Relief Namba Daikokuchou',dates:'เช็กเอาต์ 27 ก.พ. 2027 · คืนสุดท้าย 25–27 ก.พ.',priceJpy:'ไม่มีค่าห้องเพิ่มในวันนี้',priceThb:'รวมอยู่ในยอดจอง 2 คืน ฿3,464.32',priceNote:'ยอดจองแสดงในวันที่ 25–26 ก.พ. แล้ว',taxJpy:'รวมภาษีไว้ในช่วงเข้าพักประมาณ ¥800',taxThb:'ประมาณ ฿176 รวม 2 คน',taxNote:'ไม่คิดซ้ำในวันเช็กเอาต์',parking:'ไม่มีที่จอดรถของโรงแรม และวันนี้เดินทางด้วยรถไฟจาก Nankai Namba ไปสนามบิน',map:'https://maps.app.goo.gl/5EaGwtMiqqveT8b66'}
];

const feeForStop = (title: string): string | undefined => {
 if (title.includes('Arima Onsen') || title.includes('อาริมะออนเซ็น')) return 'ค่าเข้า/ออนเซ็น ¥650–1,200 (ประมาณ ฿143–264) ต่อคน; น้ำตกมิโนะเข้าฟรี';
 if (title.includes('Kurama-dera') || title.includes('วัดคุรามะเดระ')) return 'ค่าเข้าวัดและเคเบิลคาร์ประมาณ ¥700 (฿154) ต่อคน; ศาลเจ้าคิฟุเนะเข้าฟรี';
 if (title.includes('Kiyomizu-dera') || title.includes('วัดน้ำใส')) return 'ค่าเข้าชม ¥500 (ประมาณ ฿110) ต่อคน';
 if (title.includes('Kinkaku-ji') || title.includes('วัดทอง')) return 'ค่าเข้าชม ¥500 (ประมาณ ฿110) ต่อคน';
 if (title.includes('Toji Temple') || title.includes('วัดโทจิ')) return 'ค่าเข้าชมประมาณ ¥500–800 (ประมาณ ฿110–176) ต่อคน';
 if (title.includes('Fushimi Inari') || title.includes('ฟูชิมิอินาริ')) return 'เข้าชมฟรี';
 if (title.includes('Shirakawa-go') || title.includes('ชิราคาวาโกะ')) return 'เดินชมหมู่บ้านฟรี; บ้านโบราณบางหลังประมาณ ¥300–600 (฿66–132) ต่อคน';
 if (title.includes('Shinhotaka Ropeway') || title.includes('กระเช้าชินโฮทากะ')) return 'ตั๋วกระเช้า 2 ชั้น ไป-กลับ ¥3,800 (ประมาณ ฿836) ต่อคน';
 if (title.includes('Takayama Jinya') || title.includes('ทาคายาม่าจินยะ')) return 'ค่าเข้าชม ¥500 (ประมาณ ฿110) ต่อคน';
 if (title.includes('ปราสาทโอซาก้า') || title.includes('Osaka Castle')) return 'ค่าเข้าชมพิพิธภัณฑ์ ¥1,200 (ประมาณ ฿264) ต่อคน';
 if (title.includes('Tsutenkaku') || title.includes('สึเทนคาคุ')) return 'ค่าเข้าชมประมาณ ¥1,500 (ประมาณ ฿330) ต่อคน';
 if (title.includes('Biwako Valley') || title.includes('บิวะโกะ')) return 'งบกิจกรรมโดยประมาณ: ชมวิว/เล่นหิมะ ¥10,250 (฿2,255) หรือเล่นสกีพร้อมเช่าอุปกรณ์ ¥16,050 (฿3,531) ต่อคน';
 if (title.includes('Namba Yasaka')) return 'เข้าชมศาลเจ้าฟรี';
 return undefined;
};

const checklist = [
 {group:'Documents',items:['Passport','International Driving Permit (IDP)','Hotel bookings','Rental car booking','Travel insurance','Credit cards','สำเนา Passport และ IDP','Screenshot booking']},
 {group:'Clothing',items:['Heattech / Thermal 3–4 ชุด','Down jacket 1 ตัว','Fleece / Sweater 2 ตัว','เสื้อแขนยาว 3–4 ตัว','กางเกงขายาว 3 ตัว','Thermal pants 1–2 ตัว','ถุงมือ / ผ้าพันคอ / หมวกไหมพรม','ถุงเท้าหนา 4–5 คู่','รองเท้า Waterproof']},
 {group:'Electronics',items:['eSIM / SIM','Power bank','USB-C cable และ Charging adapter','Universal adapter','Car charger และ Phone holder','AirTag / Tracker','Offline Google Maps','ICOCA']},
 {group:'Car & Ski',items:['IDP และเอกสารรถเช่า','ETC card (ตรวจสอบกับบริษัทรถ)','อุปกรณ์ฤดูหนาว / Snow-chain ตามเงื่อนไขรถ','Thermal top และ pants สำหรับวัน Ski','Thick socks','Waterproof gloves และ shoes','Neck warmer / Beanie / Hand warmer']}
];

const photos = [
 {title:'Minoo Falls · Osaka',sub:'Minoo Park waterfall · Photo: Rexby',src:'https://cdn.prod.rexby.com/image/c8560715ef8244f1a1b2d725375264d3?format=webp&height=1350&width=1080',credit:'https://www.rexby.com/Empty.Japan/ttd/scenic-waterfall'},
 {title:'Arima Onsen · Kobe',sub:'Historic hot-spring town · Photo: VISIT KOBE',src:'https://www.feel-kobe.jp/lsc/upfile/articleDetail/0000/0141/141_2_l.jpg',credit:'https://www.feel-kobe.jp/en/stories/arimaonsen'},
 {title:'Kifune Shrine · Kyoto',sub:'Snowy shrine approach · Photo: TabiTore',src:'https://www.toretabi.jp/media/007/202112/7cea0a0160fb372cf15e91385396e038.jpg',credit:'https://www.toretabi.jp/zipangclub/page/henshushitsu211227.html'},
 {title:'Kinkaku-ji · Kyoto',sub:'Golden Pavilion in snow · Photo: Taiwan New Immigrants Digital Information e-Net',src:'https://nit.immigration.gov.tw/FileSystem/MultiCultural/d8e314e1-eef1-4b09-9c6a-e23e50ab5ff5.png',credit:'https://nit.immigration.gov.tw/Multicultural/Detail/3d8eae0d-34bb-4993-8da0-3eb4e5b51a6e'},
 {title:'Biwako Valley · Shiga',sub:'Winter ropeway & Lake Biwa · Photo: Biwako Valley Official',src:'https://www.biwako-valley.com/wordpress/wp-content/uploads/2021/04/1-scaled.jpg',credit:'https://www.biwako-valley.com/en/ropeway/'},
 {title:'Shirakawa-go · Gifu',sub:'Historic gassho-zukuri village in snow · Photo: VietnamPlus',src:'https://media.vietnamplus.vn/images/c14f6479e83e315b4cf3a2906cc6a51e27bcf62d5cfade9111d6ee1858caf5cbf2301056aac9d938b9d067bdd80a0704053e171119d1a20bf2c9b7b2fb00fd59/1.JPG.webp',credit:'https://www.vietnamplus.vn/photo-lang-co-shirakawago-dep-la-lung-trong-mua-dong-tuyet-trang-post489079.vnp'},
 {title:'Takayama · Gifu',sub:'Sanmachi-suji historic street · Photo: Lonely Planet',src:'https://lp-cms-production.imgix.net/2024-09/shutterstock414008956-4b89c979767c.jpg?auto=format&fit=crop&q=75&w=1920',credit:'https://www.lonelyplanet.com/articles/trip-to-takayama-japans-mountain-village'}
];

type Section = 'home'|'itinerary'|'map'|'hotels'|'budget'|'osaka'|'gallery'|'checklist'|'guide';
const menu: {id:Section;label:string;icon:string}[] = [
 {id:'home',label:'ภาพรวมทริป',icon:'⌂'},{id:'itinerary',label:'แผนรายวัน',icon:'▦'},{id:'map',label:'แผนที่เส้นทาง',icon:'⌖'},{id:'hotels',label:'ที่พัก',icon:'⌂'},{id:'budget',label:'งบประมาณ',icon:'¥'},{id:'osaka',label:'แผนเที่ยวโอซาก้า',icon:'✦'},{id:'checklist',label:'เช็กลิสต์',icon:'✓'},{id:'guide',label:'คู่มือเดินทาง',icon:'✧'}
];

export default function Home() {
 const [section,setSection] = useState<Section>('home');
 const [activeDay,setActiveDay] = useState(0);
 const [checked,setChecked] = useState<string[]>([]);
 const [currency,setCurrency] = useState<'JPY'|'THB'>('JPY');
 const [menuOpen,setMenuOpen] = useState(false);
 const progress = Math.round(checked.length/checklist.reduce((n,g)=>n+g.items.length,0)*100);
 const day = days[activeDay];
 const totalTasks = checklist.reduce((n,g)=>n+g.items.length,0);
 const budgetRows = useMemo(()=>[
  {label:'ค่าอาหารและค่าใช้จ่ายทั่วไป',jpy:'¥66,000',thb:'ประมาณ ฿14,520',note:'¥6,000 × 11 วัน / คน ตามสไลด์หน้า 44'},
  {label:'ค่าเดินทางรถไฟและ Metro',jpy:'¥5,000–8,000',thb:'ประมาณ ฿1,100–1,760',note:'ประมาณการรวมต่อคนตามสไลด์หน้า 45'},
  {label:'ค่าเข้าชมสถานที่',jpy:'¥9,850–11,000',thb:'ประมาณ ฿2,364–2,640',note:'ยอดรวมอ้างอิงตามสไลด์หน้า 38 ไม่รวมสกี'},
  {label:'ค่าเล่นสกี Biwako Valley',jpy:'¥10,250 หรือ ¥16,050',thb:'ประมาณ ฿2,255 หรือ ฿3,531',note:'เที่ยวหิมะ หรือเล่นสกี/สโนว์บอร์ดทั้งวัน ตามสไลด์หน้า 40'}
 ],[]);;
 const switchTo=(s:Section)=>{setSection(s);setMenuOpen(false);window.scrollTo({top:0,behavior:'smooth'});};
 const mapsLink=(url:string)=>url;
 return <main className="app-shell">
  <header className="topbar">
   <a className="brand" href="#" onClick={e=>{e.preventDefault();switchTo('home')}}><span className="monogram">雪</span><span>JAPAN <b>WINTER JOURNEY</b><small>17–27 FEBRUARY 2027</small></span></a>
   <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
   <nav className={menuOpen?'nav-open':''}>{menu.map(m=><button key={m.id} className={section===m.id?'nav-active':''} onClick={()=>switchTo(m.id)}>{m.label}</button>)}</nav>
   <button className="nav-cta" onClick={()=>switchTo('itinerary')}>ดูแผนเที่ยว ↗</button>
  </header>

  {section==='home' && <>
   <section className="hero" id="top"><div className="hero-shade"/><div className="hero-copy"><div className="eyebrow">✧ JAPAN WINTER COLLECTION · 2027</div><h1>A winter journey<br/><i>through Japan.</i></h1><p>เดินทาง 11 วัน ผ่านโอซาก้า โกเบ เกียวโต บิวะโกะ และภูเขาหิมะแถบทาคายาม่า</p><div className="hero-facts"><span>▦ &nbsp;17–27 FEB 2027</span><span>⌖ &nbsp;OSAKA · KOBE · KYOTO · TAKAYAMA</span></div><button className="gold-button" onClick={()=>switchTo('itinerary')}>ดูแผนการเดินทาง　↗</button></div><div className="hero-label">11 DAYS <span>·</span> 10 NIGHTS</div></section>
   <section className="stats"><div><small>TRIP DURATION</small><strong>11 <em>Days</em></strong></div><div><small>HOTEL NIGHTS</small><strong>10 <em>Nights</em></strong></div><div><small>DESTINATIONS</small><strong>05 <em>Areas</em></strong></div><div><small>TRAVEL STYLE</small><strong>ROAD <em>Trip</em></strong></div></section>
   <section className="section"><div className="section-heading"><div><div className="eyebrow dark">แผนการเดินทางรายวัน</div><h2>สำรวจแผนการเดินทาง</h2><p>เลือกวันที่เพื่อดูรายละเอียดและเปิดแผนที่นำทาง</p></div><span className="tag">11 DAYS / 2027</span></div>
    <div className="home-day-grid">{days.map((d,i)=><button key={d.date} className="home-day" onClick={()=>{setActiveDay(i);switchTo('itinerary')}}><small>DAY {String(i+1).padStart(2,'0')} · {d.date}</small><b>{d.theme}</b><span>{d.area}</span><i>View day ↗</i></button>)}</div>
   </section>
   <section className="section soft"><div className="section-heading"><div><div className="eyebrow dark">STAY & REST</div><h2>ตารางที่พัก</h2><p>ที่พักทั้ง 5 ช่วง รวม 10 คืน</p></div><button className="text-link" onClick={()=>switchTo('hotels')}>ดูที่พักทั้งหมด ↗</button></div><div className="hotel-grid">{hotels.map(h=><article className="hotel" key={h.name}><div className="hotel-symbol">⌂</div><small>{h.dates} · {h.nights}</small><h3>{h.name}</h3><p>{h.place}</p></article>)}</div></section>
   <section className="section map-section"><div><div className="eyebrow dark">เส้นทางการเดินทาง</div><h2>Across Japan</h2><p>Osaka → Kobe / Amagasaki → Kyoto → Shirakawa-go → Takayama → Osaka</p><button className="text-link" onClick={()=>switchTo('map')}>เปิดแผนที่เส้นทาง ↗</button></div><div className="map-visual"><div className="map-caption">WINTER ROAD TRIP<br/>HONSHU · JAPAN</div><span className="map-point p1">OSAKA</span><span className="map-point p2">KOBE</span><span className="map-point p3">KYOTO</span><span className="map-point p4">BIWAKO</span><span className="map-point p5">TAKAYAMA</span><div className="map-path"/></div></section>
   <section className="section soft"><div className="section-heading"><div><div className="eyebrow dark">เตรียมตัวก่อนเดินทาง</div><h2>Travel essentials</h2><p>เช็กลิสต์เอกสาร เสื้อผ้า อุปกรณ์ และรถเช่า</p></div><button className="text-link" onClick={()=>switchTo('checklist')}>เปิดเช็กลิสต์ ↗</button></div><div className="progress-card"><div><b>Checklist progress</b><span>{checked.length} / {totalTasks} completed</span></div><div className="progress-track"><i style={{width:progress+'%'}}/></div></div></section>
  </>}

  {section==='itinerary' && <section className="section page-section"><div className="eyebrow dark">แผนการเดินทางรายวัน</div><h2>แผนการเดินทางรายวัน</h2><p className="lead">กำหนดการตามสไลด์แผนเที่ยว วันที่ 17–27 กุมภาพันธ์ 2027</p>
   <div className="day-tabs">{days.map((d,i)=><button key={d.date} className={activeDay===i?'selected':''} onClick={()=>setActiveDay(i)}><small>DAY {i+1}</small><b>{d.date}</b></button>)}</div>
   <div className="day-detail"><div className="day-detail-head"><div><div className="eyebrow dark">DAY {String(activeDay+1).padStart(2,'0')} · {day.date} 2027</div><h3>{day.theme}</h3><p>{day.area}</p></div><a className="map-button" href={mapsLink(day.map)} target="_blank" rel="noreferrer">⌖ เปิด Google Maps ↗</a></div>
    <div className="day-photo-album"><img src={`/gallery/day-${String(activeDay+1).padStart(2,'0')}.jpg`} alt={`อัลบั้มภาพวันที่ ${activeDay+1} ${day.area}`}/><div><b>อัลบั้มภาพประจำวัน · วันที่ {activeDay+1}</b><span>ภาพถ่ายสถานที่จากสไลด์แผนเที่ยวต้นฉบับ</span></div></div>
   {dailyHotels[activeDay] && <article className="day-hotel-card"><div className="day-hotel-top"><div><div className="eyebrow dark">ที่พักประจำวัน</div><h4>{dailyHotels[activeDay]!.name}</h4><small>{dailyHotels[activeDay]!.dates}</small></div><a className="map-button" href={dailyHotels[activeDay]!.map} target="_blank" rel="noreferrer">⌖ Google Maps ↗</a></div><div className="day-hotel-prices"><div><small>ราคาห้องพักตามเอกสาร</small><b>{dailyHotels[activeDay]!.priceJpy}</b><span>{dailyHotels[activeDay]!.priceThb}</span><p>{dailyHotels[activeDay]!.priceNote}</p></div><div><small>ภาษีโรงแรม</small><b>{dailyHotels[activeDay]!.taxJpy}</b><span>{dailyHotels[activeDay]!.taxThb}</span><p>{dailyHotels[activeDay]!.taxNote}</p></div></div><div className="day-hotel-parking"><b>🅿 ที่จอดรถ</b><p>{dailyHotels[activeDay]!.parking}</p></div></article>}
   <div className="timeline">{day.stops.map((s,i)=><div className="timeline-item" key={i}><time>{s.time}</time><div className="timeline-dot"/><div className="timeline-content"><b>{s.title}</b>{feeForStop(s.title)&&<p className="stop-fee">🎟 {feeForStop(s.title)}</p>}{s.detail&&<p>{s.detail}</p>}{s.map&&<a href={s.map} target="_blank" rel="noreferrer">เปิดแผนที่สถานที่ ↗</a>}</div></div>)}</div>
    {day.note&&<div className="note"><b>Travel note</b><p>{day.note}</p></div>}
    <div className="day-controls"><button disabled={activeDay===0} onClick={()=>setActiveDay(v=>Math.max(0,v-1))}>← วันก่อนหน้า</button><span>{activeDay+1} / 11</span><button disabled={activeDay===10} onClick={()=>setActiveDay(v=>Math.min(10,v+1))}>วันถัดไป →</button></div>
   </div>
  </section>}

  {section==='map' && <section className="section page-section"><div className="eyebrow dark">เส้นทางและการนำทาง</div><h2>แผนที่การเดินทาง</h2><p className="lead">เลือกเปิดเส้นทางรวม หรือแผนที่รายวันใน Google Maps</p>
   <div className="map-summary"><div className="map-visual large-map"><div className="map-caption">JAPAN WINTER ROAD TRIP<br/>OSAKA · KYOTO · GIFU · SHIGA</div><span className="map-point p1">OSAKA</span><span className="map-point p2">KOBE</span><span className="map-point p3">KYOTO</span><span className="map-point p4">BIWAKO</span><span className="map-point p5">TAKAYAMA</span><div className="map-path"/></div><div className="map-route-list"><h3>เส้นทางรวม</h3>{['Osaka / Kansai Airport','Minoo & Arima Onsen / Kobe','Kyoto','Biwako Valley','Shirakawa-go & Takayama','Gero Onsen','Osaka'].map((x,i)=><div className="route-step" key={x}><span>{String(i+1).padStart(2,'0')}</span>{x}</div>)}<a className="map-button" href="https://www.google.com/maps/dir/Kansai+International+Airport/Minoh+Park/Arima+Onsen/Kifune+Shrine/Kiyomizu-dera/Biwako+Valley/Shirakawa-go/Takayama/Gero+Onsen/Osaka/" target="_blank" rel="noreferrer">Open multi-stop route ↗</a></div></div>
   <h3 className="subheading">แผนที่รายวัน</h3><div className="route-cards">{days.map((d,i)=><article className="route-card" key={d.date}><small>DAY {i+1} · {d.date}</small><b>{d.theme}</b><p>{d.area}</p><a href={d.map} target="_blank" rel="noreferrer">Open Google Maps ↗</a></article>)}</div>
   <div className="note"><b>Navigation note · Biwako Valley</b><p>ภาคผนวก PDF ระบุให้ค้นหา “びわ湖バレイ駐車場ゲート” (Biwako Valley Parking Gate) และไม่ปักหมุดยอดเขาโดยตรง โปรดตรวจสภาพถนนและยางฤดูหนาวก่อนขับขึ้นเขา</p></div>
  </section>}

  {section==='hotels' && <section className="section page-section"><div className="eyebrow dark">ภาพรวมที่พัก</div><h2>Hotel schedule</h2><p className="lead">ที่พักตามตารางโรงแรมในแผนการเดินทาง รวม 10 คืน</p><div className="hotel-list">{hotels.map((h,i)=><article className="hotel-row" key={h.name}><div className="hotel-index">0{i+1}</div><div><small>{h.dates} · {h.nights}</small><h3>{h.name}</h3><p>{h.place}</p></div><a href={h.url} target="_blank" rel="noreferrer">Map ↗</a></article>)}</div><div className="note"><b>หมายเหตุเรื่องที่จอดรถ</b><p>เอกสารระบุว่า Loisir Hotel Kyoto Toji ไม่มีที่จอดรถของโรงแรม และแนะนำลานจอดแบบหยอดเหรียญบริเวณ Toji Station โปรดตรวจสอบค่าจอดและข้อจำกัด ณ วันเข้าพัก</p><a href="https://maps.app.goo.gl/LAvLCsxxjixcZfZC8" target="_blank" rel="noreferrer">Open nearby parking ↗</a></div></section>}

  {section==='budget' && <section className="section page-section"><div className="eyebrow dark">สรุปค่าใช้จ่ายทริป</div><h2>รายละเอียดงบประมาณ</h2><p className="lead">แสดงค่าใช้จ่ายอ้างอิงต่อคนจากสไลด์ต้นฉบับ ไม่แสดงยอดส่วนบุคคลหรือสถานะการชำระเงิน</p><div className="currency-toggle"><button className={currency==='JPY'?'selected':''} onClick={()=>setCurrency('JPY')}>JPY</button><button className={currency==='THB'?'selected':''} onClick={()=>setCurrency('THB')}>THB</button></div><div className="budget-grid">{budgetRows.map(r=><article className="budget-card" key={r.label}><small>ประมาณการ · ต่อคน</small><h3>{r.label}</h3><strong>{currency==='JPY'?r.jpy:r.thb}</strong><p>{r.note}</p></article>)}</div>
   <h3 className="subheading">รายละเอียดค่าเข้าชมสถานที่ · สไลด์หน้า 38 และ 47</h3>
   <div className="hotel-list">
    {[
     ['18 ก.พ.','อาริมะออนเซ็น (Arima Onsen)','¥650–1,200','ประมาณ ฿156–288','น้ำตกมิโนะเข้าฟรี'],
     ['19 ก.พ.','วัดคุรามะเดระ (Kurama-dera) + เคเบิลคาร์','¥700','ประมาณ ฿168','ศาลเจ้าคิฟุเนะเข้าฟรี'],
     ['20 ก.พ.','วัดน้ำใส (Kiyomizu-dera)','¥500','ประมาณ ฿120','ซันเนนซากะ / นินเนนซากะ / กิออน เดินชมฟรี'],
     ['21 ก.พ.','วัดทองคินคะคุจิ (Kinkaku-ji)','¥500','ประมาณ ฿120','ศาลเจ้าฟูชิมิอินาริเข้าฟรี'],
     ['21 ก.พ.','วัดโทจิ (Toji Temple)','¥500–800 หรือสำรอง ¥1,200','ประมาณ ฿120–288','ราคาพิเศษช่วง Kyoto Winter Journey ต้องตรวจประกาศปี 2027'],
     ['23 ก.พ.','หมู่บ้านชิราคาวาโกะ (Shirakawa-go)','ฟรี – ¥600','ฟรี – ฿144','เข้าบ้านโบราณ เช่น บ้านวาดะ 300–600 เยน'],
     ['24 ก.พ.','กระเช้าชินโฮทากะ (Shinhotaka Ropeway)','¥3,800','ประมาณ ฿912','ตั๋วกระเช้า 2 ชั้น ไป-กลับ'],
     ['24 ก.พ.','ทาคายาม่าจินยะ (Takayama Jinya)','¥500','ประมาณ ฿120','ย่านเมืองเก่าซันมาจิซูจิเดินชมฟรี'],
     ['25 ก.พ.','เมืองเกโระออนเซ็น (Gero Onsen)','ฟรี','ฟรี','แช่เท้าและเดินชมเมือง'],
     ['26 ก.พ.','ปราสาทโอซาก้า (Osaka Castle)','¥1,200','ประมาณ ฿288','พิพิธภัณฑ์ปราสาท'],
     ['26 ก.พ.','หอคอยสึเทนคาคุ (Tsutenkaku)','¥1,500','ประมาณ ฿360','ตรวจสอบแพ็กเกจและโซนเข้าชม'],
     ['26 ก.พ.','อาเบโนะ ฮารุกัส 300 (Harukas 300)','¥2,200','ประมาณ ฿484','ราคาอ้างอิงผู้ใหญ่'],
     ['26 ก.พ.','พิพิธภัณฑ์สัตว์น้ำไคยูคัง (Kaiyukan)','ประมาณ ¥2,300','ประมาณ ฿506','ราคาผู้ใหญ่โดยประมาณ'],
     ['26 ก.พ.','อุเมดะสกายบิลดิ้ง (Umeda Sky Building)','ประมาณ ¥2,000','ประมาณ ฿440','จุดชมวิวเมือง'],
     ['26 ก.พ.','เท็มโปซัง (Tempozan)','ฟรี','ฟรี','ชิงช้าสวรรค์มีค่าใช้จ่ายแยก']
    ].map((r,i)=><article className="hotel-row" key={i}><div className="hotel-index">{String(i+1).padStart(2,'0')}</div><div><small>{r[0]}</small><h3>{r[1]}</h3><p>{r[4]}</p></div><div style={{textAlign:'right'}}><b>{r[2]}</b><p>{r[3]}</p></div></article>)}
   </div>
   <div className="note"><b>ยอดรวมอ้างอิงตามสไลด์หน้า 47</b><p>รวมค่าเข้าชมประมาณ ¥15,200 ต่อคน (ประมาณ ฿3,344 ที่อัตราแลกเปลี่ยน 0.22 บาท/เยน) รายการนี้เป็นชุดงบประมาณเพิ่มเติมจากตารางหน้า 38 จึงไม่ควรนำยอดรวมทั้งสองตารางมาบวกซ้ำกัน</p></div>
   <h3 className="subheading">ค่าเดินทางรถไฟและ Metro · สไลด์หน้า 39 และ 45</h3>
   <div className="hotel-list">
    {[
     ['25 ก.พ. ช่วงเย็น','รถบัสหรือรถไฟใต้ดิน Daikokucho ↔ Dotonbori','¥400','ประมาณ ฿96'],
     ['26 ก.พ. เต็มวัน','Osaka Amazing Pass 1-Day','¥3,500','ประมาณ ฿840'],
     ['26 ก.พ. เต็มวัน','Enjoy Eco Card (วันธรรมดา)','¥820','ประมาณ ฿197'],
     ['27 ก.พ. ช่วงเช้า','Nankai Rapi:t Namba → สนามบิน KIX','¥1,490','ประมาณ ฿358']
    ].map((r,i)=><article className="hotel-row" key={i}><div className="hotel-index">{String(i+1).padStart(2,'0')}</div><div><small>{r[0]}</small><h3>{r[1]}</h3></div><div style={{textAlign:'right'}}><b>{r[2]}</b><p>{r[3]}</p></div></article>)}
   </div>
   <div className="budget-grid"><article className="budget-card"><small>ทางเลือกที่ 1 · เน้นเข้าชมด้านใน</small><h3>Osaka Amazing Pass</h3><strong>¥5,390 / คน</strong><p>400 เยน + 3,500 เยน + 1,490 เยน รวมตามสไลด์หน้า 39</p></article><article className="budget-card"><small>ทางเลือกที่ 2 · เน้นเดินถ่ายรูปด้านนอก</small><h3>Enjoy Eco Card</h3><strong>¥2,710 / คน</strong><p>400 เยน + 820 เยน + 1,490 เยน รวมตามสไลด์หน้า 39</p></article></div>
   <h3 className="subheading">ค่าใช้จ่าย Biwako Valley · สไลด์หน้า 40</h3>
   <div className="budget-grid"><article className="budget-card"><small>ตัวเลือก 1 · ไม่เล่นสกี</small><h3>บัตรชมวิวและเล่นหิมะ (Sightseeing Ticket)</h3><strong>ประมาณ ¥10,250 / คน</strong><p>บัตรเข้า 4,500–5,000 เยน + เช่าชุดกันหิมะ 4,500 เยน (ถ้าจำเป็น) + ค่าจอดรถ 250 เยน + ล็อกเกอร์ 500 เยน</p></article><article className="budget-card"><small>ตัวเลือก 2 · เล่นสกีหรือสโนว์บอร์ด</small><h3>บัตร 1 วัน + เช่าอุปกรณ์ (Wear Set)</h3><strong>ประมาณ ¥16,050 / คน</strong><p>บัตร Ropeway และ Ski Lift 6,000–6,300 เยน + ชุดอุปกรณ์ 9,000 เยน + ค่าจอดรถ 250 เยน + ล็อกเกอร์ 500 เยน หมวกกันน็อกและอุปกรณ์เสริมคิดเพิ่ม</p></article></div>
   <div className="note"><b>บัตรที่ควรมี</b><p>ICOCA ใช้กับ JR / Subway / รถไฟเอกชน / รถบัสที่รองรับได้สะดวก เอกสารแนะนำว่าไม่จำเป็นต้องซื้อ JR Pass สำหรับแผนนี้ และควรตรวจสอบราคากับเวลาเปิดให้บริการจริงอีกครั้งก่อนเดินทาง</p></div>
   <div className="note"><b>หมายเหตุการคำนวณ</b><p>ราคาในสไลด์เป็นราคาอ้างอิงและอาจมีการเปลี่ยนแปลง โดยเฉพาะ Toji, Kaiyukan, Harukas 300 และ Umeda Sky Building สำหรับปี 2027 ควรตรวจประกาศทางการก่อนซื้อบัตร</p></div>
   <div className="note"><b>Budget exclusions</b><p>ไม่รวมยอดค่าเครื่องบิน โรงแรม รถเช่า และยอดเงินของผู้เดินทางแต่ละคน เนื่องจากเป็นข้อมูลการเงินส่วนตัวในเอกสารต้นทาง ค่าใช้จ่ายจริงอาจเปลี่ยนตามอัตราแลกเปลี่ยน ราคา และการเลือกใช้บริการ</p></div></section>}

  {section==='gallery' && <section className="section page-section"><div className="eyebrow dark">ภาพบรรยากาศระหว่างทริป</div><h2>อัลบั้มภาพรายวัน</h2><p className="lead">ภาพถ่ายสถานที่จากสไลด์ต้นฉบับ จัดแสดงแยกตามวันเดินทาง</p><div className="gallery-grid">{photos.map(p=><article className="gallery-card" key={p.title}><img src={p.src} alt={p.title} loading="lazy"/><div><b>{p.title}</b><span>{p.sub}</span><a href={p.credit} target="_blank" rel="noreferrer">View photo source ↗</a></div></article>)}</div><p className="small-muted">เครดิตภาพและแหล่งที่มาระบุใต้ภาพแต่ละใบ ภาพเป็นภาพถ่ายจริงจากแหล่งเผยแพร่ของสถานที่หรือสื่อท่องเที่ยว ไม่ใช่ภาพถ่ายในวันเดินทางของทริปนี้</p></section>}

  {section==='checklist' && <section className="section page-section"><div className="eyebrow dark">การเตรียมสัมภาระ</div><h2>เช็กลิสต์การเดินทาง</h2><p className="lead">รายการเตรียมตัวตามภาคผนวก กดเลือกเมื่อจัดเตรียมเรียบร้อยแล้ว</p><div className="progress-card"><div><b>ความคืบหน้าการเตรียมตัว</b><span>{checked.length} / {totalTasks} · {progress}%</span></div><div className="progress-track"><i style={{width:progress+'%'}}/></div></div><div className="check-grid">{checklist.map(g=><article className="check-group" key={g.group}><h3>{g.group}</h3>{g.items.map(item=><label className="check-item" key={item}><input type="checkbox" checked={checked.includes(item)} onChange={e=>setChecked(old=>e.target.checked?[...old,item]:old.filter(x=>x!==item))}/><span>{item}</span></label>)}</article>)}</div><p className="small-muted">หมายเหตุ: สถานะ Checklist จะอยู่ในหน้านี้ระหว่างเปิดใช้งาน และยังไม่ซิงก์ข้ามอุปกรณ์</p></section>}

  {section==='guide' && <section className="section page-section"><div className="eyebrow dark">ข้อมูลสำคัญก่อนเดินทาง</div><h2>คู่มือเดินทาง</h2><p className="lead">ข้อควรจำจากสไลด์แผนเที่ยวก่อนออกเดินทาง</p><div className="guide-grid"><article><span>🚗</span><h3>Rental car</h3><p>แผนระบุรถ Toyota พร้อมยางฤดูหนาว ประกัน และ ETC ควรตรวจสอบเงื่อนไขรถ อุปกรณ์ฤดูหนาว และจุดคืนรถสาขา Daikokucho ก่อนวันเดินทาง</p><a href="https://rent.toyota.co.jp/th/reservation/recommended/" target="_blank" rel="noreferrer">Toyota Rent a Car ↗</a></article><article><span>❄</span><h3>Winter driving</h3><p>ช่วงขึ้นเขา Biwako Valley และเส้นทางไป Takayama อาจมีหิมะหรือน้ำแข็ง ตรวจสภาพอากาศและถนนก่อนออกเดินทาง และอย่าฝืนเส้นทางหากไม่ปลอดภัย</p></article><article><span>🎿</span><h3>Ski day</h3><p>แผนกำหนดวัน Ski วันที่ 22 ก.พ. และระบุค่าเช่าอุปกรณ์เป็นราคาอ้างอิง ควรตรวจสอบการเปิดให้บริการและราคาฤดูกาล 2027 อีกครั้ง</p><a href="https://www.biwako-valley.com/" target="_blank" rel="noreferrer">Biwako Valley official site ↗</a></article><article><span>🚆</span><h3>Public transport</h3><p>เอกสารแนะนำ ICOCA สำหรับ JR, Subway, รถไฟเอกชน และรถบัสที่รองรับ ไม่จำเป็นต้องซื้อ JR Pass สำหรับแผนนี้ตามคำแนะนำในเอกสาร</p></article><article><span>🧳</span><h3>Departure day</h3><p>วันที่ 27 ก.พ. เดินทางจาก Nankai Namba ไป KIX โดยเผื่อเวลาสำหรับเช็กอิน โหลดสัมภาระ และผ่าน Security</p></article><article><span>📌</span><h3>Before you go</h3><p>ตรวจสอบเวลาเปิดทำการ การจองล่วงหน้า สภาพอากาศ ค่าเข้าชม และสถานะการเดินรถจากแหล่งทางการอีกครั้งก่อนเดินทาง</p></article></div></section>}

  {section==='osaka' && <section className="section page-section"><div className="eyebrow dark">OSAKA PLAN · SLIDES 23–29</div><h2>แผนเที่ยวโอซาก้า</h2><p className="lead">ตัวเลือกเส้นทาง 5 ธีมตามสไลด์ต้นฉบับ เก็บไว้เลือกตามความสนใจและเวลาในวันเดินทาง</p><div className="budget-grid"><article className="budget-card"><small>ตัวเลือก 1</small><h3>โอซาก้าคลาสสิก</h3><p>ปราสาทโอซาก้า → ศาลเจ้านัมบะ ยาซากะ → ตลาดคุโรมง → โฮเซ็นจิ โยโกโช → โดทงโบริ → ป้ายกูลิโกะ / สะพานเอบิสึ</p><p><b>อาหาร:</b> ทาโกะยากิ / โอโคโนมิยากิ</p></article><article className="budget-card"><small>ตัวเลือก 2</small><h3>โอซาก้าเมืองเก่า</h3><p>ชิเท็นโนจิ → เท็นโนจิ → ชินเซไก → หอคอยสึเทนคาคุ → จันจันโยโกโจ → อาเบโนะ ฮารุกัส 300</p><p><b>อาหาร:</b> คุชิคัตสึ</p></article><article className="budget-card"><small>ตัวเลือก 3</small><h3>โอซาก้าเบย์และย่านทันสมัย</h3><p>พิพิธภัณฑ์สัตว์น้ำไคยูคัง → เท็มโปซัง → ชิงช้าสวรรค์ → Osaka Bay → Umeda Sky Building</p></article><article className="budget-card"><small>ตัวเลือก 4</small><h3>โอซาก้าโมเดิร์น</h3><p>อุเมดะ → Umeda Sky Building → Osaka Station → Shin-Umeda / Takimi Koji</p></article><article className="budget-card"><small>ตัวเลือก 5</small><h3>อาหารท้องถิ่น</h3><p>ทาโกะยากิ · โอโคโนมิยากิ · คุชิคัตสึ · ยากินิกุ · อิซากายะ</p></article></div><h3 className="subheading">แผนรายวันตามสไลด์</h3><div className="note"><b>25 ก.พ. · Osaka Classic / เย็นหลังคืนรถ</b><p>16:30–16:50 น. ฝากกระเป๋าที่ Hotel Relief Namba Daikokuchou · 16:50–17:30 น. คืนรถเช่า · 18:15–19:15 น. ศาลเจ้านัมบะ ยาซากะ · 19:15–22:00 น. เดินเล่นโดทงโบริและชินไซบาชิ</p><a href="https://maps.app.goo.gl/nRjjfcM7TLT5WWwt5" target="_blank" rel="noreferrer">เปิดแผนที่โอซาก้า ↗</a></div><div className="note"><b>26 ก.พ. · Osaka Old Town / ปราสาทโอซาก้า → ชินเซไก → ช้อปปิ้งอุเมดะ</b><p>09:30–10:15 น. เดินทางไปปราสาทโอซาก้า · 10:15–12:15 น. เดินชมสวนและพิพิธภัณฑ์ · 12:15–13:00 น. เดินทางไปชินเซไก · 13:00–14:30 น. รับประทานอาหารและเที่ยวสึเทนคาคุ · 14:30–16:30 น. นัมบะ / ตลาดคุโรมง · 16:30–20:30 น. ช้อปปิ้งย่านอุเมดะและ Osaka Station</p><a href="https://www.google.com/maps/dir/Osaka+Castle/Shinsekai/Tsutenkaku/Janjan+Yokocho/Abeno+Harukas/Umeda+Sky+Building/" target="_blank" rel="noreferrer">เปิดเส้นทาง Osaka Old Town ↗</a></div><div className="note"><b>ตัวเลือกเพิ่มเติมจากสไลด์ 23–29</b><p>หากต้องการเน้นเมืองเก่า เลือก Shitennoji → Tennoji → Shinsekai → Tsutenkaku → Janjan Yokocho → Abeno Harukas ส่วนวันที่เน้นอ่าวโอซาก้า เลือก Kaiyukan → Tempozan → Osaka Bay → Umeda Sky Building โดยควรตรวจสอบเวลาทำการและบัตรเข้าชมล่วงหน้า</p></div></section>}

  <footer className="site-footer"><div>เจแปน วินเทอร์ เจอร์นีย์ 2027</div><span>แผนการเดินทางส่วนตัว · เปิดดูผ่านลิงก์</span><p>Prepared from the trip planning document. Opening hours, fares, road conditions and reservations should be rechecked before travel.</p></footer>
 </main>;
}
