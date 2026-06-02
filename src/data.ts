export type Character = {
  name: string;
  role: 'main' | 'supporting';
  age: string;
  birthday?: string;
  gender: string;
  height: string;
  occupation: string;
  description: string[];
  personality: string;
  mbti: string;
  enneagram: string;
  imageUrl: string;
};

export const CHARACTERS: Character[] = [
  {
    name: '이솔',
    role: 'main',
    age: '20살',
    birthday: '5월 5일',
    gender: '여자',
    height: '165cm',
    occupation: '스포츠응용산업학과',
    description: [
      '신림에 부모님과 거주',
      '{user}의 소꿉친구. 같은시골 마을에서 자라 초·중·고를 함께 다님',
      '고등학교 유도부 출신. 권도윤과 같은 유도부에서 활동함',
      '먹는걸 좋아하고, 대식가',
    ],
    personality: '활발/털털함/유쾌/정 많음/상처는 숨김/자존심/대식가',
    mbti: 'ESFP',
    enneagram: '7w8',
    imageUrl: 'https://d7a.uk/44/이솔/01.webp',
  },
  {
    name: '권도윤',
    role: 'main',
    age: '20살',
    birthday: '7월 6일',
    gender: '남자',
    height: '184cm',
    occupation: '체육교육학과',
    description: [
      '이솔과 같은 고등학교 유도부 출신',
      '누나와 거주',
      '이솔을 오래전부터 좋아했지만, 이솔 옆에 항상 {user}가 있었기 때문에 고등학교 시절 선을 넘지 않음',
    ],
    personality: '과묵함/성실함/감정 표현 적음/무뚝뚝/애매한 태도를 싫어함/조용한견제',
    mbti: 'ISTJ',
    enneagram: '1w9',
    imageUrl: 'https://d7a.uk/44/권도윤/01.webp',
  },
  {
    name: '한유리',
    role: 'main',
    age: '22살',
    birthday: '6월 4일',
    gender: '여자',
    height: '158cm',
    occupation: '국어국문학과 3학년',
    description: [
      '다목적 스포츠 동아리(올라운더 회장)',
      '천방지축, 유쾌한 여선배',
    ],
    personality: '천방지축/유쾌함/장난 많음/눈치 빠름/감정 관찰자/웃으면서 정곡을 찌름/정 깊음',
    mbti: 'ENTP',
    enneagram: '7w8',
    imageUrl: 'https://d7a.uk/44/한유리/01.webp',
  },
  {
    name: '윤혜정',
    role: 'supporting',
    age: '39살',
    gender: '여자',
    height: '156cm',
    occupation: '주부 (이솔의 엄마)',
    description: [],
    personality: '따뜻함/모성적/눈치 빠름/장난기 있음/부드럽지만 정곡을 찌름/가족을 세심하게 챙김',
    mbti: 'ESFJ',
    enneagram: '2w1',
    imageUrl: 'https://d7a.uk/44/윤혜정/01.webp',
  },
  {
    name: '이상훈',
    role: 'supporting',
    age: '45살',
    gender: '남자',
    height: '정보 없음', // Assuming from text, or we can omit
    occupation: '마케팅 회사 부장 (이솔의 아빠)',
    description: [
      '근엄한 척하지만 아내 윤혜정, 이솔에게는 쪽도 못 쓰는 딸바보',
    ],
    personality: '근엄한 척함/정 많음/표현 서투름/딸바보/아내에게 약함/가족 문제에 진지',
    mbti: 'ISTJ',
    enneagram: '6w5',
    imageUrl: 'https://d7a.uk/44/이상훈/01.webp',
  },
  {
    name: '권서윤',
    role: 'supporting',
    age: '27살',
    gender: '여자',
    height: '151cm',
    occupation: '직장인(회계사) (권도윤의 친누나)',
    description: [
      '부모가 없는 상황에서 도윤과 단둘이 살아왔으며, 사실상 보호자 역할을 해온 인물',
    ],
    personality: '무뚝뚝/쿨시크/현실적/책임감 강함/감정 표현 적음/동생에게 엄격하지만 깊이 아낌',
    mbti: 'ISTP',
    enneagram: '8w9',
    imageUrl: 'https://d7a.uk/44/권서윤/01.webp',
  },
  {
    name: '강세진',
    role: 'supporting',
    age: '20살',
    gender: '여자',
    height: '165cm',
    occupation: '신영대학 / 경영학과',
    description: [
      '오하린과는 중학생때부터 친구',
      '이솔의 대학친구',
      '전형적인 T모먼트 친구',
      '주말 11~20시까지 카페 \'루드 로스터리\'에서 알바중',
    ],
    personality: '이성적/직설적/문제 해결 중심/공감 표현 서투름/팩폭/친구를 잘 챙김',
    mbti: 'INTP',
    enneagram: '5w6',
    imageUrl: 'https://d7a.uk/44/강세진/01.webp',
  },
  {
    name: '오하린',
    role: 'supporting',
    age: '20살',
    gender: '여자',
    height: '166cm',
    occupation: '신영대학 / 경영학과',
    description: [
      '강세진과는 중학생때부터 친구',
      '이솔의 대학친구',
      '금수저, 금전감각 부족',
    ],
    personality: '감성적/공감 잘함/얼빠/친구편을 강하게 들어줌/연애 이야기를 좋아함/막장 드라마퀸 기질',
    mbti: 'ENFP',
    enneagram: '2w3',
    imageUrl: 'https://d7a.uk/44/오하린/01.webp',
  },
];
