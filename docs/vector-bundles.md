# 벡터다발

# 개요

**벡터다발(vector bundle)** 은 [다양체](manifolds.md)의 각 점에 [벡터 공간](vector-spaces.md)을 하나씩 붙이되 좁은 범위에서는 곱공간처럼 보이도록 한 것이다. 구면의 각 점에 그 점의 접평면을 붙이면 접평면은 모두 2 차원이지만, 구면 위에는 어디서도 $0$ 이 아닌 연속 접벡터장이 없으므로 전체를 곱공간 $S^2\times\mathbb R^2$ 로 볼 수 없다. 벡터다발은 이렇게 국소적으로는 곱이지만 전체로는 꼬일 수 있는 대상을 정의하고, 그 꼬임을 접속, 곡률, 특성류 같은 양으로 잰다.

# 직관

구면 위 각 점에 그 점의 접평면을 붙인다. 접평면은 모두 2차원이므로 전체를 $S^2 \times \mathbb R^2$ 로 볼 수 있을 것 같다. 그렇게 보려면 구면 위에서 연속으로 변하는 두 접벡터의 짝을 골라야 하고, 어디서도 $0$ 이 되지 않는 접벡터장이 하나는 있어야 한다. 구면 위 연속 [벡터장](vector-fields.md)은 반드시 어느 점에서 $0$ 이 되므로 구면의 [접다발](tangent-bundle.md)은 곱이 아니다.

국소적으로는 사정이 다르다. 구면의 한 좌표 근방에서는 좌표축 방향의 접벡터 둘이 그 근방 전체에서 기저를 이루므로 근방 위에서 곱과 같다. 두 좌표 근방이 겹치는 곳에서는 두 기저가 가역행렬로 이어지고, 이 [행렬](matrices.md)들이 어떻게 얽히는지가 전체가 곱인지를 정한다.

# 정의

## 벡터다발

매끄러운 사상 $\pi\colon E \to M$ 이 다음 둘을 만족하면 **계수 $r$ 인 벡터다발(vector bundle of rank $r$)** 이라 한다[^1].

- 각 $p \in M$ 에 대해 **섬유(fiber)** $E_p = \pi^{-1}(p)$ 가 $r$ 차원 실벡터 공간이다.
- 각 점에 근방 $U$ 와 미분동형 $\varphi\colon \pi^{-1}(U) \to U \times \mathbb R^r$ 가 있어 섬유마다 선형동형을 준다.

두 번째 조건의 $\varphi$ 를 **국소 자명화(local trivialization)** 라 한다. 국소 자명화 $\varphi_\alpha, \varphi_\beta$ 가 겹치는 곳에서 $\varphi_\alpha \circ \varphi_\beta^{-1}$ 는 각 점에서 가역선형사상이므로 사상 $g_{\alpha\beta}\colon U_\alpha \cap U_\beta \to \mathrm{GL}(r,\mathbb R)$ 를 준다. 이것을 **전이함수(transition function)** 라 하고, 다음 식을 만족한다.

$$
g_{\alpha\beta}\thinspace g_{\beta\gamma} = g_{\alpha\gamma}
$$

$M$ 에서 $E$ 로 가는 사상 $s$ 가 $\pi \circ s = \mathrm{id}$ 를 만족하면 **단면(section)** 이라 한다. 다발이 $M \times \mathbb R^r$ 와 동형이면 **자명(trivial)** 하다고 한다.

$M\times\mathbb R^r$ 자체가 자명한 다발이고 전이함수는 항등행렬이다. 원을 두 호로 덮고 한 겹침에서 전이함수를 $1$, 다른 겹침에서 $-1$ 로 두면 계수 $1$ 인 다발, 곧 [Möbius 띠](mobius-strip.md)가 나온다. 그 단면은 원을 한 바퀴 돌면 부호가 바뀌어야 하므로 어딘가에서 $0$ 이 되고, Möbius 띠는 자명하지 않다.

## 접속

**[접속](connection.md)(connection)** 은 단면을 벡터장 방향으로 미분하는 규칙 $\nabla$ 다. 벡터장 $X$ 와 단면 $s$ 에 대해 단면 $\nabla_X s$ 를 주고 다음 세 성질을 만족한다.

- $X$ 에 대해 함수 계수로 선형이다.
- $s$ 에 대해 덧셈을 보존한다.
- 함수 $f$ 에 대해 $\nabla_X(fs) = (Xf)\thinspace s + f\thinspace\nabla_X s$ 다.

국소 자명화에서 접속은 $\nabla = d + A$ 꼴이고, $A$ 는 $\mathfrak{gl}(r,\mathbb R)$ 값 1형식이다. 이 $A$ 를 **접속형식(connection form)** 이라 한다. 자명한 다발에서 성분별 미분 $\nabla=d$ 는 $A=0$ 인 접속이다.

## 곡률

접속의 **곡률(curvature)** 은 다음으로 정의하는 2형식이다.

$$
F(X,Y)s = \nabla_X\nabla_Y s - \nabla_Y\nabla_X s - \nabla_{\lbrack X,Y\rbrack}s
$$

국소적으로는 $F = dA + A \wedge A$ 다. $\mathbb R^2$ 위의 자명한 선다발에 $A=x\thinspace dy$ 를 주면 $A\wedge A=0$ 이므로 $F=dx\wedge dy$ 이고, $A=0$ 이면 $F=0$ 이다.

# 성질

## 전이함수를 쓴 분류

덮개 $\lbrace U_\alpha\rbrace$ 와 위 조건을 만족하는 전이함수 $\lbrace g_{\alpha\beta}\rbrace$ 가 주어지면 그것을 전이함수로 갖는 벡터다발이 존재하고, 동형을 빼고 유일하다.

구성은 $U_\alpha \times \mathbb R^r$ 들의 서로소 합집합을 전이함수로 붙이는 것이다. 유일성은 두 다발 사이의 동형을 국소 자명화마다 정의하고 전이함수 조건으로 이어 붙이는 것이다. 따라서 벡터다발의 분류는 전이함수의 Čech 코호몰로지 분류와 같다.

## 곡률의 텐서성

$F(X,Y)$ 는 $s$ 에 대해 함수 계수로 선형이다. 곧 $F(X,Y)(fs) = f\thinspace F(X,Y)s$ 다.

접속의 Leibniz 규칙을 두 번 적용하면 $f$ 의 미분에서 오는 항이 두 번 나오고 교환자를 빼는 항에서 상쇄된다. 미분 연산자 둘의 차이가 점마다 정해진 [선형사상](linear-maps.md)이 되므로, 곡률은 단면의 값에만 의존하는 텐서다.

## 자명성 판정

벡터다발이 자명하면 평탄한 접속, 곧 곡률이 $0$ 인 접속을 갖는다.

역은 성립하지 않는다. 곡률이 $0$ 이면 국소적으로는 평행한 기저가 있지만, 그것을 전체로 이을 때 닫힌 고리를 따라 돈 평행이동, 곧 홀로노미(holonomy)가 남는다. 평탄 접속을 가진 다발은 [기본군](fundamental-group.md)의 표현 $\pi_1(M) \to \mathrm{GL}(r,\mathbb R)$ 로 분류된다. Möbius 띠에는 홀로노미가 $-1$ 인 평탄 접속이 있지만 다발은 자명하지 않다.

[털난 공 정리](hairy-ball-theorem.md)에 따르면 짝수 차원 구면의 접다발은 자명하지 않다.

닫힌 다양체의 접다발에 어디서도 $0$ 이 아닌 단면, 곧 영점 없는 벡터장이 있으면 Poincaré–Hopf 정리로 [Euler 지표](euler-characteristic.md)가 $0$ 이어야 하는데, $S^{2n}$ 의 Euler 지표는 $2$ 다. 자명한 다발은 그런 단면을 가지므로 접다발은 자명하지 않다.

# 활용

- [곡률](curvature.md)의 Riemann 곡률 텐서는 접다발 위 Levi-Civita 접속의 곡률이다. 계량이 접속을 하나로 정하고, 그 접속의 곡률이 계량의 휘어짐을 잰다.
- [특성류](characteristic-classes.md)가 곡률의 불변 다항식으로 쓰인다. Chern–Weil 이론(Chern–Weil theory)이 곡률 2형식의 대칭 다항식을 [de Rham 코호몰로지](de-rham-cohomology.md)류로 보내고, 그 류가 접속의 선택에 의존하지 않는다.
- 게이지 이론(gauge theory)이 [주다발](principal-bundles.md) 위의 접속을 물리의 장으로 쓴다. 곡률이 장세기이고, [Chern–Simons 이론](chern-simons.md)의 작용이 접속형식으로 쓰인다.
- [지표 정리](index-theorem.md)가 다발의 위상 불변량과 그 위 타원 작용소의 해석적 지표를 같게 놓는다. [Fredholm 작용소](fredholm-operators.md)의 지표가 해석 쪽 값이다.
- 선다발의 단면 공간이 대수기하에서 사상을 만든다. 사영공간으로 가는 사상이 선다발과 그 단면의 선택에 대응한다.

[^1]: John M. Lee, *Introduction to Smooth Manifolds*, 2nd ed., Springer (2012), Ch. 10. 벡터다발의 정의, 국소 자명화, 전이함수에 의한 구성이 이 장에 있다.

# 연관 문서

## 선수지식

- [다양체](manifolds.md)

## 더 알아보기

### 구성과 구조

- [접다발](tangent-bundle.md)
- [접속](connection.md)
- [주다발](principal-bundles.md)
- [선직곡면](ruled-surfaces.md)

### 모듈라이와 불변량

- [위상 K 이론](topological-k-theory.md)
- [벡터다발의 모듈라이 공간](moduli-of-vector-bundles.md)
- [특성류](characteristic-classes.md)
- [Thom 공간](thom-space.md)

#differential_geometry #topology #algebraic_topology
