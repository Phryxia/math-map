# 구간 교환 변환

# 개요

**구간 교환 변환(interval exchange transformation)** 은 막대를 몇 조각으로 잘라 순서를 바꿔 다시 잇는 변환이다. 길이 $1$ 인 막대를 $0.5, 0.3, 0.2$ 로 잘라 거꾸로 잇고, 이것을 되풀이하면 막대 위의 한 점은 여러 위치를 옮겨 다닌다. 그 점이 막대 전체를 고르게 돌아다니는지가 물음이다.

조각이 둘이면 이 변환은 원의 회전이고, 조각이 셋 이상이면 조각의 길이와 순서가 답을 정한다. 거의 모든 길이에서 모든 점이 막대를 고르게 돌아다닌다는 것이 Masur–Veech 정리다.

# 직관

막대 $\lbrack 0,1)$ 을 조각 A, B, C 로 자르고 C, B, A 순서로 잇는다. 아래 그림의 위 줄이 자르기 전, 아래 줄이 이은 뒤다.

![위 줄은 길이 0.5, 0.3, 0.2 의 조각 A, B, C 가 순서대로 놓인 막대, 아래 줄은 C, B, A 순서로 이은 막대](figures/interval-exchange-transformations-three.svg)

A 의 점은 $0.5$ 만큼 오른쪽으로, B 의 점은 $0.3$ 만큼 왼쪽으로, C 의 점은 $0.8$ 만큼 왼쪽으로 간다. 조각마다 평행이동이라 길이가 보존된다. 점 $0.1$ 은 $0.6, 0.3, 0.8, 0, 0.5, \dots$ 로 옮겨 다닌다.

조각이 둘이면 막대의 두 조각을 맞바꾸는 것이므로, 막대의 양 끝을 이어 원으로 보면 [Poincaré 회전수](poincare-rotation-number.md) 문서의 회전이다. 회전은 각도가 무리수이면 모든 점의 궤도가 원 위에 고르게 퍼진다. 조각이 셋 이상이면 조각 사이의 경계가 여러 개라서 길이가 무리수인 것만으로는 부족하고, 조각의 순서도 영향을 준다.

# 정의

## 구간 교환 변환

길이 벡터 $\lambda=(\lambda_1,\dots,\lambda_d)$ ($\lambda_i\gt 0$, 합은 $1$) 와 $\lbrace 1,\dots,d\rbrace$ 의 순열 $\pi$ 를 둔다. 구간 $\lbrack 0,1)$ 을 왼쪽부터 길이 $\lambda_1,\dots,\lambda_d$ 인 구간 $I_1,\dots,I_d$ 로 나눈다. **구간 교환 변환** $T$ 는 각 $I_i$ 를 평행이동해, 옮긴 뒤 구간들이 왼쪽부터 $\pi$ 가 정한 순서로 놓이게 하는 변환이다.

$I_i$ 보다 왼쪽에 놓인 조각들의 길이를 더한 값을 $a_i$, 옮긴 뒤 $I_i$ 보다 왼쪽에 놓이는 조각들의 길이를 더한 값을 $b_i$ 라 한다. $x\in I_i$ 이면 $T$ 는 $x$ 를 다음 값으로 옮긴다.

$$
T(x)=x-a_i+b_i
$$

$\pi(i)$ 는 옮긴 뒤 $I_i$ 가 몇 번째에 놓이는지다. 직관 절의 예는 $d=3$, $\lambda=(0.5,0.3,0.2)$, $\pi=(3,2,1)$ 이다. $x\in I_1$ 이면 앞에 놓인 조각이 없다가 옮긴 뒤 B 와 C 가 앞에 놓이므로 $a_1=0$, $b_1=0.5$ 이고 $T(x)=x+0.5$ 다.

## 기약성과 Keane 조건

$k\lt d$ 인 어떤 $k$ 에서 $\pi(\lbrace 1,\dots,k\rbrace)=\lbrace 1,\dots,k\rbrace$ 이면 앞의 $k$ 조각이 자기들끼리만 섞이므로 변환이 둘로 갈라진다. 이런 $k$ 가 없으면 $\pi$ 를 **기약(irreducible)** 이라 한다.

조각의 경계점 $\beta_1,\dots,\beta_{d-1}$ 의 궤도가 모두 무한하고 서로 만나지 않으면, 곧 $T^m\beta_i=\beta_j$ 인 $m\ge 1$ 과 $i,j$ 가 없으면 $T$ 가 **Keane 조건(Keane condition)** 을 만족한다고 한다. 직관 절의 예는 길이가 유리수라 모든 궤도가 주기적이고 이 조건을 만족하지 않는다.

# 성질

## Keane 정리

**Keane 정리(Keane theorem)** 에 따르면 Keane 조건을 만족하는 구간 교환 변환은 극소(minimal)다. 곧 모든 점의 궤도가 $\lbrack 0,1)$ 에서 조밀하다[^1]. $\pi$ 가 기약이고 길이들이 유리수 위에서 일차독립이면 Keane 조건이 성립한다.

## 불변측도의 개수

Lebesgue 측도는 늘 불변이지만 유일한 불변측도가 아닐 수 있다. Keane 은 조각이 넷인 극소 구간 교환 변환 가운데 에르고딕 불변측도가 둘인 것을 만들었다. 조각이 $d$ 개이면 에르고딕 불변측도의 개수는 $\lfloor d/2\rfloor$ 이하다.

극소여도 궤도 위의 방문 빈도는 점마다 다를 수 있다. 회전($d=2$)에서는 이 상한이 $1$ 이어서 극소이면 유일 에르고딕이다.

## Masur–Veech 정리

**Masur–Veech 정리(Masur–Veech theorem)** 에 따르면 $\pi$ 가 기약이면 거의 모든 길이 벡터 $\lambda$ 에서 $T$ 는 유일 에르고딕이다[^2][^3]. 이런 $T$ 에서는 모든 점의 궤도가 막대를 고르게 돌아다닌다.

## 유도 변환과 Rauzy 귀납

막대의 오른쪽 끝에서, 마지막 조각과 옮긴 뒤 마지막에 놓이는 조각 가운데 짧은 쪽의 길이만큼 잘라 낸 구간을 잡는다. 그 구간 위에서 $T$ 의 [Kac 보조정리](kac-lemma.md) 문서의 유도 변환을 잡으면 다시 조각이 $d$ 개인 구간 교환 변환이 된다. 이 단계를 되풀이해 길이 벡터와 순열을 갱신하는 것을 Rauzy 귀납(Rauzy induction)이라 한다. [연분수](continued-fractions.md) 전개가 회전의 각도를 정수열로 바꾸듯, Rauzy 귀납은 구간 교환 변환을 순열과 정수 행렬의 열로 바꾼다. Masur–Veech 정리의 Veech 쪽 증명이 이 귀납 위의 불변측도를 쓴다.

## 혼합하지 않음

구간 교환 변환은 Lebesgue 측도에 대해 강혼합(strong mixing)이 아니다[^4]. 경계점이 $d-1$ 개뿐이어서 $n$ 걸음 동안 궤도가 지나는 조각의 순서는 $n$ 에 대해 다항식 개수만큼만 생기고, 그래서 엔트로피가 $0$ 이다.

# 활용

- 평평한 곡면 위의 직선 운동. 다각형을 변끼리 평행이동으로 이어 만든 곡면([Teichmüller 정리](teichmuller-theorem.md) 문서의 평평한 곡면)에서 한 방향으로 곧게 움직이는 점이 한 선분을 다시 지나는 위치를 기록하면 구간 교환 변환이 나온다. 유리각 다각형 안의 당구 궤적이 이렇게 구간 교환 변환으로 바뀐다.
- Teichmüller 이론. Masur 의 증명은 이런 곡면들의 모듈라이 공간 위의 흐름을 써서, 거의 모든 방향에서 직선 운동이 유일 에르고딕임을 보인다. [Teichmüller 공간](teichmuller-space.md)이 그 공간의 덮개다.
- 회전의 일반화. 조각이 둘인 경우의 연분수 이론과 회전수 이론을 조각이 여럿인 경우로 넓힐 때 Rauzy 귀납이 연분수 알고리즘의 역할을 맡는다.

[^1]: M. Keane, "Interval exchange transformations", Math. Z. 141 (1975), 25–31.
[^2]: H. Masur, "Interval exchange transformations and measured foliations", Ann. of Math. 115 (1982), 169–200.
[^3]: W. A. Veech, "Gauss measures for transformations on the space of interval exchange maps", Ann. of Math. 115 (1982), 201–242.
[^4]: A. Katok, "Interval exchange transformations and some special flows are not mixing", Israel J. Math. 35 (1980), 301–310.

# 연관 문서

## 선수지식

- [Poincaré 회전수](poincare-rotation-number.md)
- [Kac 보조정리](kac-lemma.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #analysis #topology
