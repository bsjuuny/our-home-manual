import type { Product } from './types';
import { computeNextDueDate, newId } from './utils';

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

function task(productId: string, title: string, type: 'cleaning' | 'replacement' | 'inspection', cycleDays: number, lastDoneAgo: number) {
  const lastDoneDate = daysAgo(lastDoneAgo);
  return {
    id: newId(),
    productId,
    title,
    type,
    cycleDays,
    lastDoneDate,
    nextDueDate: computeNextDueDate(lastDoneDate, cycleDays),
    memo: '',
  };
}

export function createSampleProducts(): Product[] {
  const ac = newId();
  const ap = newId();
  const wm = newId();
  const st = newId();
  const car = newId();
  const now = new Date().toISOString();

  return [
    {
      id: ac, name: '거실 에어컨', brand: 'LG전자', modelName: 'LW-Q23WHXA',
      category: '에어컨', purchaseDate: '2022-06-01', location: '거실',
      manualUrl: '', manualFileName: 'LG_에어컨_설명서.pdf',
      supportContact: '1544-7777', memo: '여름철 사용 전 반드시 필터 청소',
      maintenanceTasks: [
        task(ac, '필터 청소', 'cleaning', 30, 25),
        task(ac, '실외기 점검', 'inspection', 180, 120),
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: ap, name: '안방 공기청정기', brand: '삼성전자', modelName: 'AX60A5500WDD',
      category: '공기청정기', purchaseDate: '2023-01-15', location: '안방',
      manualUrl: '', manualFileName: '',
      supportContact: '1588-3366', memo: '프리필터는 물세척 가능',
      maintenanceTasks: [
        task(ap, '프리필터 청소', 'cleaning', 14, 10),
        task(ap, 'HEPA 필터 교체', 'replacement', 365, 200),
        task(ap, '탈취 필터 교체', 'replacement', 180, 50),
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: wm, name: '세탁기', brand: 'LG전자', modelName: 'F24WDAP',
      category: '세탁기', purchaseDate: '2021-03-10', location: '세탁실',
      manualUrl: '', manualFileName: '',
      supportContact: '1544-7777', memo: '통세척 코스 사용',
      maintenanceTasks: [
        task(wm, '통세척', 'cleaning', 30, 35),
        task(wm, '세제함 청소', 'cleaning', 30, 15),
        task(wm, '배수 필터 청소', 'cleaning', 60, 45),
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: st, name: '유모차', brand: '베이비젠', modelName: 'YOYO2 6+',
      category: '유모차/카시트', purchaseDate: '2023-08-20', location: '현관',
      manualUrl: '', manualFileName: 'YOYO2_설명서.pdf',
      supportContact: '02-1234-5678', memo: '시트 커버 분리 세탁 가능 (30도 이하)',
      maintenanceTasks: [
        task(st, '시트 커버 세탁', 'cleaning', 30, 20),
        task(st, '바퀴 점검·윤활', 'inspection', 90, 60),
        task(st, '프레임 청소', 'cleaning', 60, 30),
      ],
      createdAt: now, updatedAt: now,
    },
    {
      id: car, name: '자동차', brand: '현대', modelName: '아이오닉6 2023',
      category: '자동차', purchaseDate: '2023-04-05', location: '주차장',
      manualUrl: '', manualFileName: '',
      supportContact: '1588-1500', memo: '정기점검 15,000km마다',
      maintenanceTasks: [
        task(car, '에어컨 필터 교체', 'replacement', 180, 170),
        task(car, '워셔액 보충', 'replacement', 90, 80),
        task(car, '타이어 공기압 점검', 'inspection', 30, 5),
        task(car, '엔진 오일 교체', 'replacement', 365, 300),
      ],
      createdAt: now, updatedAt: now,
    },
  ];
}
