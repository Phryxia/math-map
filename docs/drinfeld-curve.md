# Drinfeld 곡선

# 개요

**Drinfeld 곡선(Drinfeld curve)** 은 유한체의 대수적 닫힘 위에서 방정식 $xy^q-x^qy=1$ 로 정의되는 평면곡선이다. $\mathrm{SL}\_2(\mathbb F_q)$ 의 기약표현 가운데 상삼각행렬의 부분군에서 유도해 얻을 수 없는 것들이 있고, 이 표현들을 만들 공간이 필요하다. Drinfeld 곡선에는 $\mathrm{SL}\_2(\mathbb F_q)$ 가 행렬 곱으로 작용하므로, 그 코호몰로지를 지표마다 갈라 그 표현들을 얻는다.

# 직관

$(x,y)\in\overline{\mathbb F}\_q^2$ 에 대해 $xy^q-x^qy$ 는 두 열 $(x,y)$ 와 $(x^q,y^q)$ 로 만든 $2\times 2$ 행렬의 행렬식이다. 행렬 $g\in\mathrm{SL}\_2(\mathbb F_q)$ 는 성분이 $\mathbb F_q$ 에 있으므로 $q$ 제곱과 교환하고, 그래서 $g$ 를 두 열에 곱해도 행렬식은 $\det g=1$ 배가 된다. 곧 $g$ 는 곡선 $Y$ 를 $Y$ 로 보낸다.

$\zeta^{q+1}=1$ 인 $\zeta$ 로 $(x,y)$ 를 곱하면 행렬식이 $\zeta^{q+1}=1$ 배가 되므로, 원소가 $q+1$ 개인 순환군 $\mu_{q+1}$ 도 $Y$ 에 작용한다. 두 작용은 교환하고, $Y$ 를 $\mu_{q+1}$ 로 나눈 몫은 점 $(x:y)$ 의 모임, 곧 사영직선에서 $\mathbb F_q$ 점 $q+1$ 개를 뺀 곡선이다.

# 정의

$q$ 는 홀수인 소수 거듭제곱이다. **Drinfeld 곡선** 은 다음 아핀 평면곡선이다.

$$
Y=\lbrace(x,y)\in\overline{\mathbb F}\_q^2:xy^q-x^qy=1\rbrace
$$

$G=\mathrm{SL}\_2(\mathbb F_q)$ 는 $(x,y)$ 를 열벡터로 보고 왼쪽에서 곱해 작용하고, $\mu_{q+1}$ 은 스칼라 곱으로 작용한다. $\ell$ 은 $q$ 와 서로소인 소수다. $\mu_{q+1}$ 의 지표 $\theta$ 마다 콤팩트 받침 $\ell$ 진 코호몰로지 $H^1\_c(Y)$ 에서 $\mu_{q+1}$ 이 $\theta$ 로 작용하는 부분을 $H^1\_c(Y)\_\theta$ 로 쓴다. 이것이 $G$ 의 표현이다.

$Y$ 는 [Deligne–Lusztig 이론](deligne-lusztig-theory.md)에서 $\mathrm{SL}\_2$ 의 분열하지 않는 극대 원환면 $\mathbf T$ 로 만든 Deligne–Lusztig 다양체이고, $\mathbf T^F\cong\mu_{q+1}$ 이다.

# 성질

## 코호몰로지의 차원

$Y$ 는 기약이고 콤팩트가 아니므로 $H^0\_c(Y)=0$, $H^2\_c(Y)$ 는 $1$ 차원이다. 몫 곡선 $X$ 는 사영직선에서 $q+1$ 점을 뺀 것이라 [Euler 지표](euler-characteristic.md)가 $1-q$ 이고, $Y\to X$ 는 $q+1$ 겹 덮개라서 $Y$ 의 Euler 지표는 다음과 같다.

$$
\chi_c(Y)=(q+1)(1-q)=1-q^2
$$

그래서 $H^1\_c(Y)$ 는 $q^2$ 차원이다.

## 지표별 분해

$H^1\_c(Y)$ 는 $\theta$ 마다 다음과 같이 갈라진다.[^1]

- $\theta=1$ 이면 $H^1\_c(Y)\_1=H^1\_c(X)$ 이고 차원 $q$ 인 [Steinberg 표현](steinberg-representation.md)이다.
- $\theta$ 가 위수 $2$ 인 지표 $\theta_0$ 이면 $H^1\_c(Y)\_{\theta_0}$ 는 차원 $(q-1)/2$ 인 기약표현 둘의 직합이다.
- $\theta^2\ne 1$ 이면 $H^1\_c(Y)\_\theta$ 는 차원 $q-1$ 인 기약표현이고, $\theta$ 와 $\theta^{-1}$ 이 같은 표현을 준다.

차원을 더하면 $q+(q-1)+(q-1)(q-1)=q^2$ 이다. 셋째 경우의 표현이 $(q-1)/2$ 개이고, 둘째 경우의 둘과 함께 상삼각행렬의 부분군에서 유도한 표현에 들지 않는 첨점 표현이다.

# 활용

- $\mathrm{SL}\_2(\mathbb F_q)$ 의 지표표. 위의 첨점 표현과 상삼각행렬의 부분군에서 유도한 주계열을 합치면 기약표현이 모두 나온다. 첨점 표현의 지표값은 [Lefschetz 고정점 공식](lefschetz-fixed-point.md)으로 고정점을 세어 계산한다.[^1]
- [Broué 추측](broue-conjecture.md)의 기하적 판본. 표수 $\ell\mid q+1$ 에서 $Y$ 의 코호몰로지 복합체가 $\mathrm{SL}\_2(\mathbb F_q)$ 의 주블록과 그 결손군의 정규화군의 블록 사이의 유도 동치를 준다.

[^1]: C. Bonnafé, *Representations of SL₂(Fq)*, Algebra and Applications 13, Springer, 2011.

# 연관 문서

## 선수지식

- [Deligne–Lusztig 이론](deligne-lusztig-theory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #algebra #algebraic_topology
