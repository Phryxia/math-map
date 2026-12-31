# 범주론 개관

# 개요

범주론(category theory)은 대상의 내부를 보지 않고 대상 사이의 사상만으로 구조를 기술하는 분야다. 집합의 곱, 군의 직접곱, 위상공간의 곱공간은 각각 따로 정의되지만, 세 경우 모두 곱으로 가는 사상이 두 성분으로 가는 사상의 쌍과 일대일로 대응한다는 같은 성질을 만족한다. 이런 성질을 사상만으로 한 번 적으면 여러 분야의 구성이 한 정의로 다뤄지고, 그 성질을 만족하는 대상이 동형을 제외하고 하나뿐이라는 것도 한 번에 증명된다.

처음 읽는 사람은 [범주](category.md)에서 시작한다.

# 지도

```mermaid
graph TD
  GP["군"] --> CA["범주"]
  PO["부분순서"] --> CA
  CA --> FU["함자"]
  LM["선형사상"] --> FU
  FU --> NT["자연변환"]
  NT --> YL["Yoneda lemma"]
  NT --> LC["극한과 쌍대극한"]
  NT --> AD["수반"]
  YL --> AD
  AD --> MO["Monad"]
  MO --> KE["Kleisli 범주와 Eilenberg–Moore 범주"]
  CC["사슬 복합체"] --> AB["아벨 범주"]
  LC --> AB
  AB --> DC["유도 범주"]
  NT --> MN["모노이드 범주"] --> MT["모듈러 텐서범주"]
  TP["텐서곱"] --> MT
  MT --> AN["애니온"]
```

# 갈래

처음 읽는 사람은 기본 언어, 보편성질의 순서로 읽는다. 그 뒤는 세 방향으로 갈린다. Monad 와 대수는 수반에서 바로 이어지고, 텐서범주와 응용은 자연변환만 읽고도 들어갈 수 있고, 고차 범주를 읽으려면 위상수학의 호모토피를 함께 읽어야 한다.

## 기본 언어

먼저 읽을 것: [부분순서](partial-orders.md)(순서론 개관), [군](groups.md)(대수 개관), [선형사상](linear-maps.md)(선형대수 개관). 시작 문서: [범주](category.md).

- [범주](category.md): 대상과 사상, 합성과 항등
- [함자](functors.md): 범주 사이의 구조 보존 사상
- [자연변환](natural-transformations.md): 함자 사이의 사상, 함자 범주

## 보편성질

먼저 읽을 갈래: 기본 언어. 먼저 읽을 것: [위상 공간](topology.md)(위상 개관), [사슬 복합체](chain-complexes.md)(대수 개관). 시작 문서: [Yoneda lemma](yoneda-lemma.md).

- [Yoneda lemma](yoneda-lemma.md): 대상이 그것이 받는 사상 전체로 결정된다
  - [표현 가능 함자](representable-functors.md): 보편 성질로 정의한 대상을 함자의 표현으로 읽는다
- [Grothendieck 구성](grothendieck-construction.md): 함자가 주는 집합이나 범주를 한 범주와 사영 함자로 모은다, 원소의 범주와 표현 가능성, 이산 쌍대올화, 밀도 정리
- [극한과 쌍대극한](limits-colimits.md): 곱, 당김, 쌍대곱을 하나의 보편성질로 적는다
  - [아벨 범주](abelian-categories.md): 핵과 여핵으로 상을 지목해 완전열을 원소 없이 쓰는 범주, Freyd–Mitchell 매장정리
  - [End 와 coend](ends-coends.md): 두 자리에 같은 대상을 넣은 함자의 극한과 쌍대극한, 자연변환의 집합과 함자의 텐서곱, co-Yoneda 와 Kan 확장의 공식
- [유도 범주](derived-categories.md): 준동형 사상(quasi-isomorphism)에 역사상을 붙여 분해와 원래 가군을 같은 대상으로 보는 범주, 삼각 구조와 유도 함자
- [수반](adjunctions.md): 자유 구성과 망각 함자의 쌍, 단위와 쌍대단위
  - [층](sheaves.md): 국소 데이터를 이어 하나로 만드는 조건을 만족하는 전층, 줄기와 층화
  - [Grothendieck 위상](grothendieck-topologies.md): 대상마다 덮개 체를 정하는 세 공리, 준위상의 덮개족, 사이트 위의 층, 비이산 위상과 표준 위상, Zariski 사이트와 étale 사이트
  - [토포스](topos-theory.md): 집합의 범주를 공리로 뽑아낸 범주, 부분대상 분류자와 내부 논리
  - [Kan 확장](kan-extensions.md): 한 함자를 다른 함자를 따라 더 큰 정의역으로 늘리는 구성 가운데 보편성질로 정해지는 것, 쌍대극한으로 값을 적는 점별 공식, 극한과 수반이 그 특수한 경우
  - [Isbell 쌍대성](isbell-duality.md): 전층을 표현 가능 함자로 가는 자연변환들로, 여전층을 거꾸로 보내는 두 함자의 수반, 두 번 보내도 그대로인 반사 전층, 순서 집합에서 Dedekind–MacNeille 완비화
- [데카르트 닫힌 범주](cartesian-closed-categories.md): 유한 곱과 지수 대상, 곱하기 함자의 오른쪽 수반으로 적은 커링, 단순 타입 lambda calculus 의 해석
  - [Lawvere 고정점 정리](lawvere-fixed-point-theorem.md): 약한 점 전사 사상이 있으면 모든 자기사상이 고정점을 가진다, Cantor 정리와 Russell 역설과 정지 문제를 한 대각선 논법으로 묶는다

## Monad 와 대수

먼저 읽을 갈래: 보편성질. 먼저 읽을 것: [대칭군](symmetric-groups.md)(대수 개관). 시작 문서: [Monad](monads.md).

- [Monad](monads.md): 수반이 남기는 자기함자와 두 자연변환
- [Kleisli 범주와 Eilenberg–Moore 범주](kleisli-eilenberg-moore.md): monad 를 다시 수반으로 분해하는 두 방법
- [Lawvere 이론](lawvere-theories.md): 등식 이론의 모든 항을 사상으로 모은 유한 곱 범주, 유한 곱을 보존하는 함자로서의 모형, 집합 위의 유한 monad 와의 대응
- [Operad](operads.md): 변수가 n 개인 연산의 집합과 끼워 넣는 합성, 자기사상 operad 로 가는 사상으로서의 대수, 작은 원판 operad 와 반복 고리 공간

## 텐서범주와 응용

먼저 읽을 갈래: 기본 언어. 먼저 읽을 것: [군의 표현](group-representations.md)(대수 개관), [텐서곱](tensor-products.md)(선형대수 개관). 시작 문서: [모노이드 범주](monoidal-categories.md).

- [모노이드 범주](monoidal-categories.md): 텐서곱과 단위 대상, 오각형 등식과 연접 정리
  - [Tannaka 쌍대성](tannaka-duality.md): 섬유함자를 가진 대칭 모노이드 범주에서 아핀 군 스킴을 복원하는 정리
  - [Enriched 범주](enriched-categories.md): hom 집합을 모노이드 범주의 대상으로 바꾼 범주, 원순서와 거리공간과 2-범주가 한 틀에 드는 예, 닫힌 모노이드 범주 자신이 enriched 범주가 되는 것
  - [Day 합성곱](day-convolution.md): 함자 범주에 coend 로 얹은 텐서곱, 모노이드가 lax 모노이드 함자와 같다는 것과 생성함수의 곱
- [모듈러 텐서범주](modular-tensor-categories.md): 짜임과 모듈러 $S$ 행렬을 가진 범주
- [애니온](anyons.md): 준입자의 교환 통계가 범주의 짜임으로 기술된다

## 고차 범주

먼저 읽을 갈래: 기본 언어. 먼저 읽을 것: [호모토피군](homotopy-groups.md)과 [단순 집합](simplicial-sets.md)(위상 개관). 시작 문서: [무한 범주](infinity-categories.md).

- [무한 범주](infinity-categories.md): 사상 사이의 사상을 모든 차수에서 갖는 범주, 안쪽 Kan 조건

호몰로지 대수 쪽 응용은 [de Rham 코호몰로지](de-rham-cohomology.md)와 [대수적 K 이론](algebraic-k-theory.md)에, 프로그래밍 언어와 맺는 대응은 [Curry–Howard 대응](curry-howard.md)에 있다.

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [범주](category.md)

#category_theory #algebra #overview
