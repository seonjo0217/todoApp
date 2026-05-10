# todoApp — AWS 클라우드 입문 실습용 정적 사이트

AWS 클라우드 1일 입문 강의 07장 "GitHub에서 정적 사이트 배포"에서 사용하는 실습용 코드입니다.

## 사용 방법

EC2(Ubuntu 24.04 + Nginx) 서버에서 아래 명령을 순서대로 실행합니다.

```bash
cd ~
git clone https://github.com/seonjo0217/todoApp.git
sudo cp -r ~/todoApp/* /var/www/html/
```

브라우저에서 `http://[퍼블릭IP]` 로 접속하면 할 일 목록 앱이 표시됩니다.

## 구성

```
todoApp/
├── index.html     ← 메인 페이지 (Tailwind CSS CDN)
└── src/
    ├── app.js     ← DOM 연결 코드
    └── todo.js    ← 순수 함수 (추가/토글/삭제/필터/정렬/카운트)
```

## 기능

- 할 일 추가 / 완료 토글 / 삭제
- 전체 / 미완료 / 완료 필터
- 드래그 앤 드롭으로 순서 변경
- 남은 항목 / 완료 / 전체 개수 표시
- **브라우저 localStorage에 JSON으로 자동 저장** — 새로고침해도 데이터가 남아 있습니다 (저장 키: `todoApp.state.v1`)

## 데이터 초기화

브라우저 개발자 도구(F12) → Application 탭 → Local Storage → 해당 사이트 → `todoApp.state.v1` 항목 삭제 후 새로고침
