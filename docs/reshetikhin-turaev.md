# Reshetikhin–Turaev 불변량

# 개요

**Reshetikhin–Turaev 불변량(Reshetikhin–Turaev invariant)** 은 3 차원 공간 안의 고리 그림에서 출발해 닫힌 3 차원 [다양체](manifolds.md)마다 붙이는 수다. 매듭 없는 고리 하나에 정수 $p$ 를 적은 그림은 [렌즈 공간](lens-spaces.md) $L(p,1)$ 을 나타내고, 같은 다양체를 나타내는 그림은 고리를 더하거나 미끄러뜨리는 이동으로 얼마든지 바뀐다. 그림에서 계산한 수가 다양체의 불변량이 되려면 이 이동에 따라 값이 바뀌지 않아야 한다. 구성은 [모듈러 텐서범주](modular-tensor-categories.md)의 단순대상들을 양자차원만큼의 무게로 섞어 고리마다 칠하고, 그 값이 이동에 불변임을 범주의 모듈러 조건으로 보인다.

# 직관

3 차원 다양체를 평면에 그릴 수 있는 자료로 바꿔야 한다. Lickorish–Wallace 정리(Lickorish–Wallace theorem)에 따르면 모든 닫힌 유향 3 차원 다양체는 $S^3$ 안의 프레임 링크(framed link)를 따라 수술해서 얻어진다. 수술은 링크의 각 성분을 둘러싼 고체원환을 도려내고 프레이밍이 지정한 방식으로 다시 붙이는 조작이고, 프레이밍은 각 성분에 붙는 정수 하나다. 3 차원 다양체가 정수가 적힌 링크 도식 하나로 바뀐다.

같은 다양체를 주는 링크는 여럿이므로 도식에서 계산한 값이 곧바로 다양체의 불변량이 되지는 않는다. Kirby 정리가 그 모호성을 안정화와 손잡이 미끄러짐 두 이동으로 정리하고, 두 이동에 값이 변하지 않게 맞추는 것이 남는 일이다. 매듭 도식에서 Reidemeister 이동을 다룰 때와 같은 상황이다.

구성의 요지는 [매듭 불변량](knot-invariants.md)에서 [Jones 다항식](jones-polynomial.md)을 Kauffman 괄호로 만드는 절차와 같고, 차원이 하나 높다.

| | Jones 다항식 | Reshetikhin–Turaev |
|---|---|---|
| 대상 | $S^3$ 안의 매듭 | 닫힌 3 차원 다양체 |
| 표현 | 평면 도식 | $S^3$ 안의 프레임 링크 위 수술 |
| 표현의 모호성 | Reidemeister 이동 | Kirby 이동 |
| 불변임을 보이는 방법 | 상태합이 이동에 안 변함 | 색칠 합이 이동에 안 변함 |

모듈러 텐서범주(modular tensor category, MTC)는 각 교차점과 각 고리에 무엇을 대응시킬지 정하고, 매듭 도식과 Reidemeister 이동의 논리는 그 대응이 따르는 틀을 정한다.

모든 단순대상을 자기 양자차원만큼의 무게로 섞은 형식합

$$
\omega=\sum_id_iX_i
$$

으로 수술 링크를 색칠하면 그 값이 [Kirby 계산법](kirby-calculus.md)의 Kirby 이동에 불변이 된다. 이 불변성은 $S$ [행렬](matrices.md)의 가역성, 곧 모듈러 조건과 동치다.

# 정의

## 리본 그래프의 값매김

MTC $\mathcal C$ 에서 출발한다. 각 성분에 단순대상 라벨이 붙은 $S^3$ 안의 프레임 링크 $L$ 에 대해 값 $F(L)\in\mathbb C$ 를 다음 규칙으로 정한다.

- 라벨 $i$ 인 풀린 고리 하나는 $F=d_i$ 다.
- 교차점: 꼬임 $c_{X,Y}$ 를 대응시킨다.
- 성분의 비틀림(프레이밍) 한 번: $\theta_i$ 를 곱한다.
- 전체는 라벨 붙은 도식을 사상들의 합성으로 읽고 그 대각합을 취한 값이다.

리본 구조(쌍대성 + 비틀림)가 사영과 대각합의 정의를 보장한다. $F$ 는 Reidemeister II, III 에 불변이고 I 에 대해서는 $\theta_i$ 만큼 달라진다. 그래서 프레임 링크를 쓴다. $\mathrm{SU}(2)\_k$ 에서 라벨을 전부 1 로 두면 $F$ 가 곧 Kauffman 괄호의 1 의 거듭제곱근 특수화다.

## 수술 공식

라벨을 고정하지 않고 $\omega$ 로 색칠한다. 성분이 $m$ 개인 링크 $L$ 에 대해

$$
F(L_\omega)=\sum_{i_1,\dots,i_m}d_{i_1}\cdots d_{i_m}F(L;i_1,\dots,i_m)
$$

로 두고, 이음수 행렬의 부호수를 $\sigma(L)$ 이라 하자. 수술로 얻은 다양체를 $M_L$ 이라 하면 다음이 불변량이다.

$$
\tau(M_L)=F(L_\omega)\cdot\mathcal D^{-m-1}\cdot\Big(\frac{\Delta_+}{\mathcal D}\Big)^{-\sigma(L)}
$$

$\tau(M_L)$ 을 Reshetikhin–Turaev 불변량이라 한다. $\Delta_\pm=\sum_id_i^2\theta_i^{\pm1}$ 이다.

$\mathcal D=\sqrt{\sum_id_i^2}$ 는 MTC 의 전체 차원이다. 빈 링크 곧 $M=S^3$ 을 넣으면 $\tau(S^3)=\mathcal D^{-1}=S_{00}$ 이 나온다. $\tau(S^3)$ 이 1 이 아닌 것이 이 규약의 특징이고, 뒤의 곱셈 공식이 보정 인자 없이 성립하게 하는 대가다.

- 프레이밍 $0$ 인 풀린 고리는 $S^1\times S^2$ 를 준다. $F=\sum_id_i^2=\mathcal D^2$, $m=1$, $\sigma=0$ 이므로 $\tau(S^1\times S^2)=\mathcal D^2\cdot\mathcal D^{-2}=1$ 이다.
- 프레이밍 $+1$ 인 풀린 고리는 $S^3$ 을 준다. $F=\Delta_+$, $\sigma=1$ 이므로 $\tau=\Delta_+\mathcal D^{-2}\cdot\mathcal D/\Delta_+=\mathcal D^{-1}$ 이고, 빈 링크의 값과 같다.

## TQFT 확장

경계가 있는 다양체까지 확장하면 곡면 $\Sigma$ 마다 벡터공간 $Z(\Sigma)$ 가 생기고 다음 공리를 만족한다. 이것이 3 차원 [TQFT](topological-quantum-field-theory.md)(topological quantum field theory)다.

$$
Z(\Sigma_1\sqcup\Sigma_2)=Z(\Sigma_1)\otimes Z(\Sigma_2),\qquad
Z(M_1\cup_\Sigma M_2)=\langle Z(M_1),Z(M_2)\rangle
$$

[원환면](torus.md)에서는 $\dim Z(T^2)$ 가 단순대상 개수와 같고, [사상류군](mapping-class-group.md) $\mathrm{SL}\_2(\mathbb Z)$ 가 $S,T$ 행렬로 작용한다.

# 성질

## Kirby 이동에 대한 불변성

$\tau(M_L)$ 은 $M_L$ 의 수술 표현에 의존하지 않으므로 닫힌 유향 3 차원 다양체의 불변량이다. 증명은 Kirby 계산법의 두 이동에 대한 불변성 확인이다.

- Kirby I (안정화): 다른 성분과 떨어진 $\pm1$ 프레임 풀린 고리 하나를 더하거나 뺀다.
- Kirby II (손잡이 미끄러짐): 한 성분을 다른 성분을 따라 미끄러뜨린다.

*Kirby II.* $\omega=\sum_id_iX_i$ 로 색칠한 고리에 라벨 $j$ 고리를 한 번 걸면(Hopf 고리) 그 값은

$$
\sum_id_i\cdot\frac{S_{ij}}{S_{00}}=\frac{(S^2)\_{0j}}{S_{00}^2}=\mathcal D^2\thinspace\delta_{j0}
$$

이므로 $j\neq0$ 에서 $0$ 이다. 손잡이 미끄러짐이 만드는 차이가 이런 통과항으로 나타나고 그 항들이 전부 소멸한다. 모듈러 조건은 $(S^2)\_{0j}=\delta_{j0}$ 을 쓸 때 들어간다.

$S$ 가 가역이 아니면 $S^2$ 가 전하켤레 치환이 되지 못해 소멸이 일어나지 않는다. 모듈러 조건 없이도 매듭 불변량은 얻지만 3 차원 다양체 불변량으로는 올라가지 못한다. 라벨 하나를 고정하면 미끄러뜨릴 때 라벨이 섞이므로 $\omega$ 로 모든 라벨을 한꺼번에 쓴다.

*Kirby I.* 떨어진 $\pm1$ 고리 하나를 $\omega$ 로 색칠하면 값이

$$
\Delta_\pm=\sum_id_i^2\theta_i^{\pm1}
$$

만큼 곱해진다. 이 인자는 소멸하지 않으므로 나눠 준다. 몇 번 나눌지는 이음수 행렬의 부호수 $\sigma(L)$ 가 정하고, $\sigma(L)$ 은 3 차원 다양체만으로 정해지지 않는 수술 표현에 딸린 4 차원 자료다. 그래서 정규화 인자가 링크의 자료에 의존한다. $\square$

## 프레이밍 변칙과 중심 전하

$\Delta_\pm$ 두 수는 다음 관계를 만족한다.

$$
\Delta_+\Delta_-=\mathcal D^2,\qquad \frac{\Delta_+}{\mathcal D}=e^{2\pi ic/8}
$$

첫 식은 $\Delta_+/\mathcal D$ 가 절댓값 1 임을 뜻하고, 둘째 식이 그 위상각을 $c$ 로 적는다. 둘째 식은 $c$ 를 $8$ 을 법으로만 정한다. $c$ 는 순수하게 [범주](category.md)에서 정의되는 유리수인데, 그 범주가 [정점작용소대수](vertex-operator-algebras.md)(vertex operator algebra, VOA)에서 왔다면 $c$ 가 그 VOA 의 중심 전하와 일치한다. $\mathrm{SU}(2)\_k$ 라면

$$
c=\frac{3k}{k+2}
$$

이다. $\Delta_\pm$ 는 링크를 안정화할 때 나오는 인자이므로, 수술 공식의 정규화 인자 $\Delta_+/\mathcal D$ 에서 중심 전하를 $8$ 을 법으로 읽을 수 있다.

## SL₂(Z) 사영표현

$T_{ij}=\delta_{ij}\theta_i$ 로 두면 $S,T$ 가 다음을 만족한다.

$$
S^4=\mathrm{id},\qquad (ST)^3=\frac{\Delta_+}{\mathcal D}\thinspace S^2
$$

$\mathrm{SL}\_2(\mathbb Z)$ 의 표시가 $(ST)^3=S^2$ 와 $S^4=1$ 이므로 위 식은 $S,T$ 가 사영표현(projective representation)을 준다는 뜻이고, 그 사영 인자가 정확히 프레이밍 변칙과 같은 수다. 곧 사상류군 표현이 진짜 표현이 되지 못하는 이유와 $\tau$ 가 프레이밍에 의존하는 이유가 같은 하나다.

## 예: 렌즈 공간

프레이밍 $p$ 인 풀린 고리 하나를 수술하면 렌즈 공간 $L(p,1)$ 이 나온다. 성분이 하나이므로 $m=1$ 이고 $\sigma=\mathrm{sgn}(p)$ 이며

$$
\tau(L(p,1))=\Big(\sum_id_i^2\theta_i^{\thinspace p}\Big)\mathcal D^{-2}\Big(\frac{\Delta_+}{\mathcal D}\Big)^{-\mathrm{sgn}(p)}
$$

이 된다. $p=\pm1$ 은 $S^3$ 을, $p=0$ 은 $S^1\times S^2$ 를 준다.

## 불변량의 구별 능력

$\tau$ 는 완전 불변량이 아니다. 한 레벨의 $\mathrm{SU}(2)\_k$ 만으로는 구별하지 못하는 다양체 쌍이 있고, 값이 0 이 되어 아무 정보도 주지 않는 경우도 있다. 모든 $k$ 를 한꺼번에 보면 $k\to\infty$ 에서의 점근 거동과, $q$ 를 형식 변수로 보는 Ohtsuki 급수가 고전적 불변량과 이어진다.

[Witten 점근 추측](witten-asymptotics.md)은 다음 진술이다. $k\to\infty$ 에서 $\tau_k(M)$ 의 점근전개의 선행항이 $M$ 위의 평탄 $\mathrm{SU}(2)$ 접속들의 기여 합으로 주어지고, 각 기여의 위상이 Chern–Simons 작용값, 진폭이 [Reidemeister 비틀림](reidemeister-torsion.md)으로 나온다.

이 추측은 여러 다양체족에서 증명되었다. [Casson 불변량](casson-invariant.md)은 아래 Ohtsuki 급수의 1 차항으로 나온다.

# 활용

## Jones 다항식의 재현

$\mathrm{SU}(2)\_k$ 에서 모든 성분에 라벨 1 곧 스핀 $1/2$ 를 달고 $S^3$ 안의 매듭을 보면, $F$ 의 정의가 Kauffman 괄호의 skein 관계와 그대로 일치한다. 변수 대응은

$$
q=e^{2\pi i/(k+2)},\qquad A=q^{-1/4}
$$

이고, 그 결과 $S^3$ 안의 매듭 $K$ 에 대한 라벨 1 불변량이 Jones 다항식 $V_K(t)$ 를 $t=q$ 에서 평가한 값이 된다. 상태합으로 구하는 왼손 삼엽매듭의 $V(t)=-t^{-4}+t^{-3}+t^{-1}$ 을 이 1 의 거듭제곱근에서 평가한 수가 곧 $\mathrm{SU}(2)\_k$ 의 불변량이다.

라벨을 $n$ 으로 올리면 색 Jones 다항식이 나오고, $\mathfrak{sl}\_N$ 을 쓰면 [HOMFLY](homfly-polynomial.md)(Hoste–Ocneanu–Millett–Freyd–Lickorish–Yetter), 직교·심플렉틱 계열에서는 Kauffman 다항식이 나온다. Jones 다항식은 모든 $k$ 에서의 라벨 1 값을 다항식 하나로 묶은 것이고, 3 차원 다양체 불변량은 같은 구성을 수술로 확장한 것이다.

## 계산 복잡도

$\tau$ 를 정확히 계산하는 것은 어렵다. $\mathrm{SU}(2)\_k$ 에서 $k=3$ 혹은 $k\ge5$ 이면 매듭의 Jones 값을 1 의 $(k+2)$ 제곱근에서 정확히 계산하는 문제가 $\char35{}\mathrm P$ 어려움이고, 반면 덧셈 오차 안에서 근사하는 문제는 $\mathrm{BQP}$ 완전이다. 후자가 위상적 양자계산이 설계되는 근거다. 애니온을 땋는 물리적 과정이 곧 $F$ 를 계산하는 회로이므로, 양자컴퓨터가 잘하는 일과 이 불변량의 근사가 같은 문제다.

빠져 있는 $k=1,2,4$ 는 각각 자명하거나 자유 페르미온이거나 Clifford 군만 주어 고전적으로 계산된다. 고전적으로 계산되는 $k=2$ 가 Ising 범주이고, 보편 양자계산을 주는 $k=3$ 은 Fibonacci 범주를 부분범주로 담는다.

## 다른 불변량과의 관계

- Ohtsuki 급수: $q=e^{h}$ 로 두고 $h$ 에 대해 전개하면 유한형 불변량(Vassiliev 이론의 3 차원판)의 [생성함수](generating-functions.md)가 나온다. 1 차항이 Casson 불변량이다.
- 범주화: [Khovanov 호몰로지](khovanov-homology.md)는 Jones 다항식을 사슬복합체의 [Euler 지표](euler-characteristic.md)로 올려놓는다.
- 점근에서 나타나는 평탄 접속의 모듈라이가 [기하학적 Langlands](geometric-langlands.md) 쪽과 같은 재료를 쓴다.

# 연관 문서

## 선수지식

- [모듈러 텐서범주](modular-tensor-categories.md)
- [매듭 불변량](knot-invariants.md)
- [Kirby 계산법](kirby-calculus.md)

## 더 알아보기

- [Witten 점근 추측과 Ohtsuki 급수](witten-asymptotics.md)

#topology #algebraic_topology #category_theory #construction
