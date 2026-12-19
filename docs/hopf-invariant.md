# Hopf 불변량

# 개요

**Hopf 불변량(Hopf invariant)** 은 차원이 다른 구면 사이의 사상 $f:S^{2n-1}\to S^n$ 에 매기는 정수 불변량이다. 원에서 원으로 가는 사상은 몇 번 감는지로 세지만, Hopf 사상 $S^3\to S^2$ 에 같은 셈을 하려면 $H_3(S^2)$ 를 보아야 하고 이 군이 $0$ 이라 어느 사상에서도 정수가 나오지 않는다. Hopf 불변량은 사상을 따라 공을 붙여 만든 공간의 [코호몰로지](cohomology.md)에서, 차수 $n$ 생성원의 제곱이 차수 $2n$ 생성원의 몇 배인지로 정수를 읽는다.

# 직관

원에서 원으로 가는 사상은 몇 번 감는지로 센다. $f:S^1\to S^1$ 이 유도하는 $f_\ast:H_1(S^1)\to H_1(S^1)$ 이 정수배이고 그 정수가 차수다. Hopf 사상 $S^3\to S^2$ 에 같은 것을 하려면 $H_3(S^3)\to H_3(S^2)$ 를 보아야 하는데 $H_3(S^2)=0$ 이라 어느 사상에서도 정수가 나오지 않는다.

사상에서 수가 나오지 않으니 사상으로 붙인 공간을 본다. $S^2$ 에 4 차원 공을 $f$ 를 따라 붙여 $C_f$ 를 만들면 코호몰로지는 어느 $f$ 에서나 차수 $0,2,4$ 에 $\mathbb Z$ 하나씩이고, 달라지는 것은 곱이다. 차수 $2$ 의 생성원 $\alpha$ 를 제곱하면 차수 $4$ 에 놓이므로, 차수 $4$ 의 생성원을 $\beta$ 라 할 때 $\alpha\cup\alpha=m\beta$ 인 정수 $m$ 이 하나 정해지고 이것이 Hopf 불변량이다. 상수사상에서는 붙인 공의 테두리 전체가 한 점으로 가서 $C_f$ 가 $S^2$ 와 $S^4$ 를 한 점에서 붙인 것이라 $m=0$ 이고, Hopf 사상에서는 $C_f$ 가 복소 사영평면 $\mathbb{CP}^2$ 라 $m=1$ 이므로 두 사상은 호모토픽하지 않다.

# 정의

## 사상뿔

$f:S^{2n-1}\to S^n$ 의 **사상뿔(mapping cone)** $C_f=S^n\cup_f e^{2n}$ 은 $S^n$ 에 $2n$ 차원 공을 $f$ 를 따라 붙인 공간이다. 그 정수계수 코호몰로지 $H^k(C_f;\mathbb Z)$ 는 $k=0,n,2n$ 에서 $\mathbb Z$ 이고 나머지 차수에서는 $0$ 이다.

직관 절에서 상수사상의 사상뿔은 $S^2\vee S^4$ 이고 Hopf 사상의 사상뿔은 $\mathbb{CP}^2$ 다.

## Hopf 불변량

$n$ 이 짝수이고 $\alpha,\beta$ 가 $H^n(C_f)$ 와 $H^{2n}(C_f)$ 의 생성원이면, $\alpha\cup\alpha\in H^{2n}(C_f)$ 이므로 다음 식을 만족하는 정수 $H(f)$ 가 하나 정해진다.

$$
\alpha\cup\alpha=H(f)\thinspace\beta
$$

이 정수를 $f$ 의 **Hopf 불변량** 이라 한다. $\alpha$ 를 $-\alpha$ 로 바꿔도 $\alpha\cup\alpha$ 는 그대로이고, $\beta$ 를 $-\beta$ 로 바꾸면 $H(f)$ 의 부호가 바뀐다. $C_f$ 의 $2n$ 세포에 방향을 고정하면 $\beta$ 가 정해지므로 $H(f)$ 도 정해진다. 직관 절의 계산은 상수사상에서 $H=0$, Hopf 사상에서 $H=\pm 1$ 이다.

# 성질

## 홀수 차원

$n$ 이 홀수이면 컵곱의 등급 교환법칙에서 $\alpha\cup\alpha=(-1)^{n\cdot n}\alpha\cup\alpha$ 이므로 $2(\alpha\cup\alpha)=0$ 이다. $H^{2n}(C_f)\cong\mathbb Z$ 에는 꼬임이 없으므로 $\alpha\cup\alpha=0$ 이고, 정수 Hopf 불변량은 $0$ 이다.

## 준동형

$H:\pi_{2n-1}(S^n)\to\mathbb Z$ 는 준동형이다. $f$ 를 호모토피로 움직이면 사상뿔이 [호모토피 동치](homotopy-equivalence.md)로 바뀌므로 $H(f)$ 는 호모토피류에만 의존한다. 두 사상의 합 $f+g$ 의 사상뿔에서, 두 사상뿔 $C_f$ 와 $C_g$ 를 $S^n$ 위에서 붙인 공간으로 가는 사상이 있다. 붙인 공간에서는 컵곱이 두 $2n$ 세포마다 따로 계산되므로, 이 사상으로 견주면 $H(f+g)=H(f)+H(g)$ 가 나온다.

## Hopf 사상 셋

$\eta:S^3\to S^2$ , $\nu:S^7\to S^4$ , $\sigma:S^{15}\to S^8$ 의 Hopf 불변량은 모두 $1$ 이다. 사상뿔이 각각 복소, 사원수, 팔원수 사영평면 $\mathbb{CP}^2$ , $\mathbb{HP}^2$ , $\mathbb{OP}^2$ 이고, 세 공간 모두 낮은 차수 생성원의 제곱이 높은 차수 생성원이다.

## Whitehead 곱의 불변량

$\iota_n$ 을 항등사상의 호모토피류라 하면 짝수 $n$ 에서 $H(\lbrack\iota_n,\iota_n\rbrack)=\pm 2$ 다. 여기서 $\lbrack\cdot,\cdot\rbrack$ 는 Whitehead 곱(Whitehead product)이다. 그러므로 $H$ 의 상은 $2\mathbb Z$ 를 포함하고, 짝수 $n$ 에서 $\pi_{2n-1}(S^n)$ 은 무한군이다. Serre 정리로 이 군은 $\mathbb Z$ 와 유한군의 직합이다.

## Adams 정리

Adams 정리(Adams' theorem)는 $H(f)=1$ 인 $f:S^{2n-1}\to S^n$ 이 $n=1,2,4,8$ 일 때만 있다는 것이다. $n=1$ 에서는 $\mathbb Z/2$ 계수 판본을 쓴다[^1].

증명은 $\mathbb Z/2$ 계수로 내려가는 데서 시작한다. $H(f)$ 가 홀수이면 $\mathbb Z/2$ 계수에서 [Steenrod 제곱](steenrod-operations.md) $\mathrm{Sq}^n$ 이 $\alpha$ 를 $\beta$ 로 보낸다. $n$ 이 $2$ 의 거듭제곱이 아니면 Adem 관계(Adem relations)가 $\mathrm{Sq}^n$ 을 더 낮은 제곱들의 합성의 합으로 쓰는데, 사상뿔에는 중간 차수의 코호몰로지가 없어 각 합성이 $0$ 이다.

$n=2^k$ 인 경우는 2차 코호몰로지 연산(secondary cohomology operation) $\Phi_{i,j}$ 를 만들어 $k\le 3$ 으로 줄인다. [위상 K 이론](topological-k-theory.md)의 [Adams 연산](adams-operations.md)을 쓰면 같은 결론이 $\psi^2\psi^3=\psi^3\psi^2$ 의 계수 비교로 나온다.

## 얽힘수

매끄러운 $f:S^3\to S^2$ 의 서로 다른 두 정칙값의 역상은 $S^3$ 안의 두 원이고, 그 얽힘수(linking number)가 $H(f)$ 다. Hopf 사상에서 두 올은 한 번 얽힌 원이라 $H(\eta)=1$ 이다.

# 활용

- [나눗셈 대수](division-algebras.md). $\mathbb R^n$ 위의 쌍선형 곱에 영인자가 없으면 $n=1,2,4,8$ 이다. 그런 곱에서 Hopf 구성으로 만든 $S^{2n-1}\to S^n$ 사상의 Hopf 불변량이 $1$ 이므로 Adams 정리가 차원을 제한한다.
- 평행화 가능한 구면. $S^{n-1}$ 의 [접다발](tangent-bundle.md)이 자명한 것은 $n=1,2,4,8$ 일 때뿐이다. 자명화에서 Hopf 불변량 $1$ 인 사상이 만들어진다.
- 구면 올다발. 올다발 $S^{n-1}\to S^{2n-1}\to S^n$ 의 [올화](fibrations.md) 긴 [완전열](exact-sequences.md)에서 사영 사상의 Hopf 불변량이 $\pm1$ 이므로, 이런 올다발은 $n=1,2,4,8$ 에서만 있다.
- 구면의 [호모토피군](homotopy-groups.md). 짝수 $n$ 에서 $H$ 의 상은 $n=2,4,8$ 이면 $\mathbb Z$ 이고 그 밖에서는 $2\mathbb Z$ 다.
- [스펙트럼 수열](spectral-sequences.md). Adams 가 증명에 쓴 2차 연산은 Adams 스펙트럼 수열(Adams spectral sequence)의 미분 $d_2$ 로 다시 해석된다.

[^1]: J. F. Adams, *On the non-existence of elements of Hopf invariant one*, Ann. of Math. **72** (1960), 20–104. K 이론의 Adams 연산을 쓴 짧은 증명은 J. F. Adams and M. F. Atiyah, *K-theory and the Hopf invariant*, Quart. J. Math. **17** (1966), 31–38. 교과서 서술은 A. Hatcher, *Algebraic Topology* (2002) 4.B 절이다.

# 연관 문서

## 선수지식

- [코호몰로지](cohomology.md)
- [올화](fibrations.md)

## 더 알아보기

- [Adams 연산](adams-operations.md)

#algebraic_topology #topology #algebra
