# 특성류

# 개요

**특성류(characteristic class)** 는 벡터다발에 밑공간의 [코호몰로지](cohomology.md)류를 대응시키는 불변량이다. 구면 위에 어디서도 $0$ 이 아닌 접벡터장을 그리려 하면 영점의 위치는 옮길 수 있어도 없앨 수가 없는데, 몇 번 실패한 것만으로는 구면의 접다발이 자명하지 않다는 증명이 되지 않는다. 자명한 다발의 특성류는 $0$ 이므로, 특성류를 계산해 $0$ 이 아니면 그 다발이 자명하지 않음이 증명된다.

# 직관

구 $S^2$ 의 [접다발](tangent-bundle.md)이 자명한지 묻는다. 자명하면 전역 기저가 있고 기저의 첫 벡터는 어디서도 $0$ 이 아닌 [벡터장](vector-fields.md)이므로, 그런 벡터장을 만들어 본다. 북극에서 남극으로 흐르는 벡터장을 적으면 두 극에서 크기가 $0$ 이 되고, 극을 피해 옆으로 돌려 적도 방향으로 도는 벡터장을 만들어도 두 극에서 $0$ 이다. 영점의 위치는 옮길 수 있지만 없앨 수가 없다.

영점 하나를 둘러싼 작은 원을 따라가며 벡터가 몇 바퀴 도는지 세면, 북극의 흐름에서 $+1$ 바퀴 남극에서 $+1$ 바퀴라 합이 $2$ 이고 적도로 도는 벡터장에서도 두 영점의 회전수 합이 $2$ 다. 곡률로도 같은 수가 나온다. 반지름 $1$ 인 구의 Gauss 곡률은 어디서나 $1$ 이고 넓이가 $4\pi$ 이므로 곡률의 적분 $4\pi$ 를 $2\pi$ 로 나누면 $2$ 이고, 구를 찌그러뜨리면 곡률은 점마다 달라지지만 적분값은 그대로다.

이 수 $2$ 는 벡터장을 어떻게 고르든, 곡면을 어떻게 구부리든 같은 값이고 $0$ 이 아니다. 벡터다발마다 이런 수를 코호몰로지류로 주는 규칙이 특성류다.

# 정의

## 특성류

밑공간이 $M$ 인 계수 $r$ 인 실 또는 복소 [벡터다발](vector-bundles.md) $E$ 마다 $H^\ast(M)$ 의 원소 $c(E)$ 를 대응시키는 규칙 가운데, 동형인 다발에 같은 원소를 주고 사상 $f : N \to M$ 에 대해 $c(f^\ast E) = f^\ast c(E)$ 를 만족하는 것을 **특성류** 라 한다.

## Chern 류

복소 벡터다발의 **전 Chern 류(total Chern class)** $c(E)$ 는 다음 세 조건으로 결정된다[^1].

- 자연성: $c(f^\ast E) = f^\ast c(E)$
- Whitney 합 공식(Whitney sum formula): $c(E \oplus F) = c(E)\thinspace c(F)$
- 정규화: $\mathbb{CP}^1$ 위 동어반복 선다발(tautological line bundle) $\gamma$ 에 대해 $c_1(\gamma)$ 가 $H^2(\mathbb{CP}^1;\mathbb Z) \cong \mathbb Z$ 의 생성원의 음수

$E$ 의 계수가 $r$ 이면 전 Chern 류를 다음 식으로 쓴다.

$$
c(E) = 1 + c_1(E) + \dots + c_r(E)
$$

$c_i(E) \in H^{2i}(M;\mathbb Z)$ 를 $i$ 번째 **Chern 류(Chern class)** 라 한다.

$\mathbb{CP}^1=S^2$ 의 접다발을 복소 선다발로 보면 $c_1(TS^2)$ 는 생성원의 $2$ 배이고, $S^2$ 위에서 적분한 값 $2$ 가 직관 절의 회전수 합이다. 자명한 다발 $M\times\mathbb C^r$ 은 한 점 위의 다발을 당긴 것이므로 $c=1$ 이다.

실 벡터다발에는 $\mathbb Z/2$ 계수의 [Stiefel–Whitney 류](stiefel-whitney-classes.md) $w_i \in H^i(M;\mathbb Z/2)$ 가 같은 꼴의 공리로 정의되고, 방향 지어진 계수 $r$ 실 다발에는 Euler 류(Euler class) $e(E) \in H^r(M;\mathbb Z)$ 가 있다.

## Chern–Weil 사상

$E$ 에 [접속](connection.md) $\nabla$ 를 주고 [곡률](curvature.md) 2형식을 $F$ 라 한다. $\mathrm{GL}(r,\mathbb C)$ 의 켤레 작용에서 불변인 다항식(invariant polynomial) $P$ 에 대해 $P(F)$ 는 $M$ 위의 [미분형식](differential-forms.md)이고, 그 [de Rham 코호몰로지](de-rham-cohomology.md)류를 대응시키는 사상을 **Chern–Weil 사상(Chern–Weil homomorphism)** 이라 한다. 전 Chern 류는 이 사상으로 다음 류가 된다.

$$
c(E) \thinspace=\thinspace \left\lbrack \det\left(I + \frac{i}{2\pi}F\right)\right\rbrack
$$

$\det$ 를 차수별로 펼치면 $c_i(E)$ 가 곡률의 $i$ 차 불변 다항식으로 나온다. $c_1$ 은 $(i/2\pi)\thinspace\mathrm{tr}(F)$ 의 류다.

반지름 $1$ 인 구의 접다발을 복소 선다발로 보고 Levi-Civita 접속을 주면 $F=-iK\thinspace dA$ 이고 $K=1$ 이다. 그러면 $(i/2\pi)F=dA/2\pi$ 이고 그 적분은 $4\pi/2\pi=2$ 로, 위의 $c_1(TS^2)$ 와 같다.

# 성질

## 접속 선택의 무관성

불변 다항식 $P$ 와 접속 $\nabla$ 에 대해 $P(F^{\nabla})$ 는 닫힌 형식이고, 그 코호몰로지류는 $\nabla$ 의 선택에 의존하지 않는다(Chern–Weil)[^2].

닫힘은 Bianchi 항등식 $d_{\nabla}F = 0$ 과 $P$ 의 불변성에서 나온다. 두 접속 $\nabla_0, \nabla_1$ 의 차이는 다발 준동형이므로 $\nabla_t = (1-t)\nabla_0 + t\nabla_1$ 이 다시 접속이고, $P(F_t)$ 를 $t$ 로 미분하면 완전형식이 된다. $t$ 에 대해 적분하면 두 류의 차가 완전형식의 류이므로 $0$ 이다.

접속은 [단위분할](partitions-of-unity.md)로 언제나 존재하므로 이 정리로 특성류를 곡률에서 계산할 수 있다. 직관 절에서 구를 찌그러뜨려도 적분값이 그대로인 것이 이 정리의 예다.

## 자명성 판정

$E$ 가 자명하면 차수가 양수인 모든 특성류가 $0$ 이다. 자명한 다발은 한 점 위의 다발을 당긴 것이고 한 점의 양의 차수 코호몰로지는 $0$ 이므로, 자연성에서 이 결론이 나온다.

역은 성립하지 않는다. $n$ 이 홀수이면 구 $S^n$ 의 접다발은 차수가 양수인 [Pontryagin 류](pontryagin-classes.md), Stiefel–Whitney 류, Euler 류가 모두 $0$ 이지만, $n$ 이 $1, 3, 7$ 이 아니면 자명하지 않다[^3].

## 분할 원리

임의의 벡터다발 $E \to M$ 에 대해 사상 $\pi : N \to M$ 이 있어 $\pi^\ast$ 가 코호몰로지에서 단사이고 $\pi^\ast E$ 가 선다발의 직합이 된다. 이것을 분할 원리(splitting principle)라 한다.

$N$ 으로 $E$ 의 깃발다발(flag bundle)을 취하면 된다. 이 정리에 따라 특성류의 항등식은 선다발의 직합에서만 확인하면 충분하다. Chern 류를 선다발 성분의 1차 류 $x_1,\dots,x_r$ 의 기본 대칭식으로 쓰는 것이 표준 계산법이고, 이 $x_i$ 를 Chern 근(Chern roots)이라 한다.

## Euler 류와 Gauss–Bonnet

$M$ 이 콤팩트 방향 [다양체](manifolds.md)이면 $\int_M e(TM) = \chi(M)$ 이다.

Euler 류를 곡률로 쓴 것이 [Gauss–Bonnet 정리](gauss-bonnet.md)의 일반화이고, 짝수 차원에서 Pfaffian 이 그 불변 다항식이다. 구에서 이 적분이 $2$ 를 주는 것이 직관 절의 계산이다.

# 활용

- [지표 정리](index-theorem.md)의 우변이 특성류의 적분이다. [곱셈적 종수](multiplicative-genera.md)인 Todd 류와 $\hat A$ 류가 그 적분에 들어가고, 좌변의 해석적 지표와 같다는 것이 정리의 내용이다.
- [Chern–Simons 이론](chern-simons.md)의 작용이 4차원 특성류 $\mathrm{tr}(F \wedge F)$ 의 원시함수다. 레벨의 양자화가 그 특성류의 적분이 정수라는 데서 나온다.
- 게이지 이론에서 순간자 수가 $c_2$ 의 적분이다. 이 정수로 접속의 [모듈라이 공간](moduli-space.md)이 성분으로 나뉜다.
- 복소 [대수다양체](algebraic-varieties.md)의 수치 불변량을 준다. Hirzebruch–Riemann–Roch 공식이 [층](sheaves.md) 코호몰로지의 교대합을 접다발과 층의 Chern 류로 계산한다.

[^1]: J. W. Milnor and J. D. Stasheff, *Characteristic Classes*, Annals of Mathematics Studies 76, Princeton University Press (1974), §14. Chern 류를 결정하는 공리와 그 유일성이 이 절에 있다.

[^2]: S. Kobayashi and K. Nomizu, *Foundations of Differential Geometry*, Vol. II, Wiley (1969), Ch. XII. 불변 다항식에서 코호몰로지류를 얻는 구성과 접속 독립성 증명이 이 장의 내용이다.

[^3]: J. F. Adams, "On the non-existence of elements of Hopf invariant one", *Annals of Mathematics* 72 (1960), 20–104. Sⁿ 의 접다발이 자명한 것은 n = 1, 3, 7 일 때뿐임을 보인다.

# 연관 문서

## 선수지식

- [벡터다발](vector-bundles.md)
- [de Rham 코호몰로지](de-rham-cohomology.md)

## 더 알아보기

- [분류공간](classifying-spaces.md)
- [Stiefel–Whitney 류](stiefel-whitney-classes.md)
- [Pontryagin 류](pontryagin-classes.md)
- [스핀 구조](spin-structures.md)
- [Miyaoka–Yau 부등식](miyaoka-yau-inequality.md)

#differential_geometry #algebraic_topology #topology
