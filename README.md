# @junkwon91/rn-design-system

React Native 앱에서 함께 쓰는 디자인 시스템 라이브러리입니다. 라이트·다크 테마 토큰과 8개 카테고리 37개 컴포넌트, 어디서든 부를 수 있는 Toast · Dialog · BottomSheet · Popup을 제공합니다.

[![CI](https://github.com/JunKwon91/rn-design-system/actions/workflows/ci.yml/badge.svg)](https://github.com/JunKwon91/rn-design-system/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React%20Native-0.81+-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)
![Version](https://img.shields.io/badge/version-2.3.1-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 문서

| 문서 | 내용 |
|---|---|
| [기획서](https://junkwon91.github.io/rn-design-system/) | 목표, 범위·성공 기준, 요구사항, 토큰 설계, 컴포넌트 37개 설계서(Figma 다크·라이트), 기술 결정, 일정 |
| [결과 보고서](https://junkwon91.github.io/rn-design-system/report.html) | 성공 기준 결과, 계획 대비 변경, 토큰 결과, Figma와 실제 화면 비교, 문제 해결 기록, 회고 |
| [컴포넌트 레퍼런스](docs/components.md) | 컴포넌트별 props와 스크린샷 |
| [테마](docs/theme.md) | AppTheme 구조, 토큰 목록, 앱에서 테마 확장하기 |
| [전역 호출 API](docs/imperative.md) | toast · dialog · bottomSheet · popup 셋업과 호출 방법 |
| [설계 결정 기록](DECISIONS.md) | ADR 51건 |

## 스크린샷

한 벌의 토큰으로 라이트와 다크가 함께 바뀝니다. 아래는 저장소에 들어 있는 example 갤러리 앱 화면입니다.

| 라이트 | 다크 |
|:---:|:---:|
| ![갤러리 라이트](docs/screenshots/home-light.png) | ![갤러리 다크](docs/screenshots/home-dark.png) |

| | | |
|:---:|:---:|:---:|
| ![Button](docs/screenshots/button-dark.png) | ![Input](docs/screenshots/input-dark.png) | ![Switch](docs/screenshots/switch-dark.png) |
| **Button** · 형태 · 크기 · 상태 | **Input** · 기본 · 오류 · 비활성 | **Switch** · 켜짐 · 꺼짐 |
| ![Badge](docs/screenshots/badge-dark.png) | ![DataTable](docs/screenshots/datatable-dark.png) | ![Progress](docs/screenshots/progress-dark.png) |
| **Badge** · 점 · 숫자 · 라벨 | **DataTable** · 정렬 · 밀도 | **Progress** · 막대 · 원형 |
| ![Dialog](docs/screenshots/dialog-dark.png) | ![BottomSheet](docs/screenshots/bottom-sheet-single-snap-dark.png) | ![Toast](docs/screenshots/toast-dark.png) |
| **Dialog** · 함수 호출 | **BottomSheet** · 드래그 · 높이 단계 | **Toast** · 대기열 · 자동 닫힘 |

## 특징

- **라이트·다크** · 의미 토큰 28개를 두 모드에 각각 연결했습니다. 컴포넌트는 현재 모드를 모르고, 테마만 바꾸면 전체가 바뀝니다.
- **2단계 색 토큰** · 원시 색 44개 → 의미 토큰 28개. 글자와 배경 대비는 WCAG AA 이상으로 맞췄습니다.
- **함수로 부르는 모달** · `toast.success()`, `await dialog.confirm()`처럼 화면 어디서든 부릅니다. 앱 루트에 Host를 한 번만 두면 되고, 여러 건은 순서대로 보여 줍니다.
- **UI 스레드 애니메이션** · Switch · SegmentedControl · BottomSheet · Progress · Tooltip 등은 Reanimated 4로 움직입니다.
- **Figma와 같은 값** · 색 · 글꼴 · 간격 · 둥글기 토큰을 Figma 변수와 같은 이름과 값으로 둡니다.
- **타입 안전** · 앱에서 `DefaultTheme`을 `AppTheme`으로 확장하면 styled 안에서 토큰이 자동완성되고 오타는 컴파일 단계에서 잡힙니다.
- **테스트와 CI** · jest 12개 파일 61개 테스트. GitHub Actions가 Node 22 · 24에서 lint → 타입 검사 → 테스트 → 빌드를 확인합니다.

## 한눈에

| 항목 | 내용 |
|---|---|
| 컴포넌트 | 37개 (화면 요소 33 + 전역 Host 4), 8개 카테고리 |
| 토큰 | 원시 색 44 · 의미 색 28 · 글꼴 12 · 간격 14 · 둥글기 7 · 상호작용 2 |
| 코어 | React Native 0.81+ · React 19 · TypeScript · styled-components 6 |
| 애니메이션 | Reanimated 4 (+ react-native-worklets) |
| 상태 · 아이콘 | Zustand · lucide-react-native |
| 배포 | GitHub 태그로 설치 (npm 레지스트리에는 올리지 않음). 최신 v2.3.1 |
| 사용처 | [LottoStats](https://github.com/JunKwon91/lotto-stats) |

## 컴포넌트

| 카테고리 | 수 | 컴포넌트 |
|---|:---:|---|
| primitives | 3 | Text · Spacer · Divider |
| surface | 3 | Screen · Card · Section |
| action | 3 | Button · IconButton · FAB |
| input | 7 | Input · SearchInput · Checkbox · Radio · RadioGroup · OptionCard · Switch |
| display | 5 | DataTable · SegmentedControl · Tabs · Badge · Chip |
| list | 1 | SettingsRow |
| feedback | 7 | EmptyState · ErrorView · LoadingView · Skeleton · LinearProgress · CircularProgress · Tooltip |
| modal | 8 | Toast · Dialog · BottomSheet · Popup (+ 각 Host) |

컴포넌트별 크기 · 상태 · 규칙은 [기획서 5장](https://junkwon91.github.io/rn-design-system/#components), props는 [컴포넌트 레퍼런스](docs/components.md)에 있습니다.

## 설치

npm 레지스트리에 배포하지 않고 GitHub 태그로 설치합니다.

```bash
npm install '@junkwon91/rn-design-system@github:JunKwon91/rn-design-system#v2.3.1'
```

설치 시 `prepare` 스크립트가 `react-native-builder-bob` 빌드를 실행해 `lib/` 산출물을 생성합니다. peer 의존성 8종은 앱이 직접 설치하며, 한 패키지라도 두 벌이 설치되면 Context·네이티브 모듈 등록이 깨지므로 단일 인스턴스를 보장해야 합니다(`npm ls`로 deduped 확인).

```bash
npm install \
  react react-native styled-components \
  react-native-reanimated react-native-gesture-handler \
  react-native-safe-area-context react-native-svg react-native-worklets
```

<details>
<summary>peer 의존성 버전 표</summary>

| 패키지 | 범위 | 단일 인스턴스 필요 이유 |
|---|---|---|
| react | `>=19.0.0` | renderer |
| react-native | `>=0.81.0` | 네이티브 브리지 |
| styled-components | `>=6.0.0` | ThemeContext |
| react-native-reanimated | `>=4.0.0` | worklet runtime · UI thread |
| react-native-gesture-handler | `>=2.0.0` | 네이티브 등록 |
| react-native-safe-area-context | `>=5.0.0` | SafeAreaProvider Context |
| react-native-svg | `>=15.0.0` | 네이티브 view 등록 |
| react-native-worklets | `>=0.8.0` | reanimated 4 의존 |

`react-native-reanimated` 셋업 시 `babel.config.js`에 `'react-native-worklets/plugin'`을 마지막 plugin으로 추가해야 합니다. dependencies(`lucide-react-native`, `zustand`)는 라이브러리가 함께 끌어오므로 별도 설치가 필요 없습니다.

</details>

## 빠른 시작

앱 루트에 세 가지를 한 번 셋업합니다: **테마 타입 확장** · **Provider 중첩** · **imperative Host 마운트**.

```tsx
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from 'styled-components/native';
import {
  lightTheme, darkTheme,
  DialogHost, ToastHost, BottomSheetHost, PopupHost,
} from '@junkwon91/rn-design-system';

import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  const theme = useColorScheme() === 'dark' ? darkTheme : lightTheme;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider theme={theme}>
        <SafeAreaProvider>
          <RootNavigator />
          {/* imperative Host — 쓰는 것만 마운트 */}
          <DialogHost />
          <ToastHost />
          <BottomSheetHost />
          <PopupHost />
        </SafeAreaProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
```

이후 화면에서는 컴포넌트를 바로 조합하고, imperative 유틸을 어디서든 호출합니다.

```tsx
import { Screen, Card, Text, Button, toast } from '@junkwon91/rn-design-system';

export default function HomeScreen() {
  return (
    <Screen>
      <Card title="이번 달" meta="2026-06" showDivider>
        <Text variant="bodyBase">최근 활동이 12건 있습니다.</Text>
        <Button label="자세히" onPress={() => toast.success('불러오는 중')} />
      </Card>
    </Screen>
  );
}
```

<details>
<summary>테마 타입 확장 (styled 자동완성)</summary>

`src/styled.d.ts`에서 `DefaultTheme`을 `AppTheme`으로 보강하면 styled 콜백 안에서 `theme.colors.x` 자동완성과 오타 검사가 동작합니다. 라이브러리는 `DefaultTheme`을 점유하지 않고 타입만 export하므로, 값 주입은 앱이 담당합니다.

```ts
import 'styled-components';
import 'styled-components/native';
import type { AppTheme } from '@junkwon91/rn-design-system';

declare module 'styled-components' {
  export interface DefaultTheme extends AppTheme {}
}
declare module 'styled-components/native' {
  export interface DefaultTheme extends AppTheme {}
}
```

도메인 토큰을 더하는 방법은 [docs/theme.md](docs/theme.md)를 참고하세요.

</details>

## 개발

```bash
npm test          # jest — 스토어 유닛 + 컴포넌트 접근성 쿼리
npm run lint      # eslint
npm run typecheck # tsc --noEmit (루트 tsconfig)
npm run prepare   # react-native-builder-bob 빌드 → lib/
```

PR과 main 푸시 시 GitHub Actions(CI)가 Node 22·24에서 lint → 타입체크 → 테스트 → 빌드를 검증합니다.

## 라이선스

MIT — Copyright (c) 2026 JunKwon91
