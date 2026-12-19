# 등질공간

# 개요

**등질공간(homogeneous space)** 은 대칭 변환으로 어느 점이든 다른 어느 점으로 옮길 수 있는 공간이다. 구면은 회전으로 북극을 어느 점으로든 옮길 수 있고, 북극을 제자리에 두는 회전은 북극을 축으로 한 회전뿐이다. 그래서 구면의 점은 회전 전체를 북극 둘레의 회전으로 나눈 것과 일대일로 대응한다. 등질공간은 이렇게 공간을 [Lie 군](lie-groups.md)과 한 점을 고정하는 부분군으로 적어, 공간의 거리와 부피를 군의 계산으로 구한다.

# 직관

구면 $S^2$ 의 어느 점이든 회전으로 북극에서 옮겨 올 수 있고, 북극을 그대로 두는 회전은 $z$ 축 회전뿐이다. 그러면 구면의 점에 회전 하나를 대응시킬 때 그 회전은 하나로 정해지지 않는다. 두 회전 $g$, $g'$ 가 같은 점을 줄 필요충분조건은 $g^{-1}g'$ 가 $z$ 축 회전이라는 것이다. 점과 일대일로 대응하는 것은 회전 하나가 아니라 $z$ 축 회전군의 잉여류이고, 구면은 $\mathrm{SO}(3)/\mathrm{SO}(2)$ 가 된다.

구면 위 계량 가운데 회전으로 변하지 않는 것을 찾는 일도 이 꼴로 바뀐다. 추이성 때문에 북극의 값이 나머지 모든 점의 값을 정하고, 그 값이 잘 정의되려면 북극의 접평면에서 $z$ 축 회전에 불변이어야 한다. 접평면 위의 회전 불변 내적은 상수배를 빼고 하나이므로 구면의 회전 불변 계량도 상수배를 빼고 하나다.

# 정의

## 등질공간

Lie 군 $G$ 의 매끄러운 작용을 가진 다양체 $M$ 이 **등질공간**이라는 것은 작용이 추이적(transitive)이라는 뜻, 곧 어떤 $p,q\in M$ 에 대해서도 $g\thinspace p=q$ 인 $g\in G$ 가 있다는 뜻이다[^1]. 점 $p$ 의 **안정자(stabilizer)** 는 다음 부분군이다.

$$
G_p=\lbrace g\in G:g\thinspace p=p\rbrace
$$

구면 $S^2$ 에 $\mathrm{SO}(3)$ 가 회전으로 작용하면 등질공간이고, 북극 $N$ 의 안정자 $G_N$ 은 $z$ 축 회전의 군 $\mathrm{SO}(2)$ 다. 평면 $\mathbb R^2$ 에 평행이동의 군 $\mathbb R^2$ 가 작용하면 등질공간이고 모든 점의 안정자가 자명군이다.

## 잉여류 다양체

$H\le G$ 가 닫힌 부분군일 때 잉여류(coset) 집합 $G/H$ 에는 몫사상 $\pi\colon G\to G/H$ 를 침몰(submersion)로 만드는 매끄러운 구조가 유일하게 있고, 그 차원은 $\dim G-\dim H$ 다. 이 다양체를 **잉여류 다양체(coset manifold)** 라 한다. $G$ 의 왼쪽 곱이 $G/H$ 에 추이적으로 작용하므로 $G/H$ 는 등질공간이다.

$\mathrm{SO}(3)/\mathrm{SO}(2)$ 의 차원은 $3-1=2$ 이고, 직관 절에서 이것이 구면의 점과 일대일로 대응했다.

## 등방표현

$o=eH\in G/H$ 의 접공간 $T_o(G/H)$ 는 $\mathfrak g/\mathfrak h$ 와 동형이고, $H$ 가 수반작용으로 여기에 작용한다. 이 표현을 **등방표현(isotropy representation)** 이라 한다. 여기서 $\mathfrak g$ 와 $\mathfrak h$ 는 각각 $G$ 와 $H$ 의 [Lie 대수](lie-algebras.md)다. 구면에서 $\mathrm{SO}(2)$ 의 등방표현은 북극의 접평면을 같은 각만큼 돌리는 회전이다.

# 성질

## 안정자의 닫힘

작용이 연속이므로 $G_p$ 는 닫힌 부분군이고, Cartan 닫힌 부분군 정리(closed subgroup theorem)로 Lie 부분군이다.

## 궤도와 안정자

$G$ 가 $M$ 에 추이적으로 작용하면 $g\thinspace G_p\mapsto g\thinspace p$ 가 미분동형 $G/G_p\to M$ 을 준다.

이 사상은 잘 정의되고 전단사다. 미분이 $\mathfrak g/\mathfrak g_p\to T_pM$ 로 단사이므로 몰입(immersion)이고, $G$ 가 2차 가산이므로 [Baire 범주 정리](baire-category.md)로 상이 내부점을 가져 차원이 같아진다. 따라서 국소 미분동형이고, 전단사이므로 미분동형이다.

이 정리로 등질공간은 모두 $G/H$ 꼴이다. 구면은 $\mathrm{SO}(n+1)/\mathrm{SO}(n)$, [실사영공간](real-projective-space.md)은 $\mathrm{SO}(n+1)/\mathrm{S}(\mathrm{O}(1)\times\mathrm{O}(n))$, 쌍곡공간은 $\mathrm{SO}^+(n,1)/\mathrm{SO}(n)$ 이다. 여기서 $\mathrm{S}(\mathrm{O}(1)\times\mathrm{O}(n))$ 은 [행렬식](determinants.md)이 $1$ 인 블록 대각 [직교행렬](orthogonal-matrices.md)의 군이다.

## 주다발 구조

$\pi\colon G\to G/H$ 는 구조군 $H$ 인 [주다발](principal-bundles.md)이다.

$H$ 의 오른쪽 곱이 섬유를 보존하고 각 섬유에서 자유롭고 추이적이다. 국소 자명화는 $\mathfrak h$ 의 여공간을 지수사상으로 보낸 조각을 국소 단면으로 삼아 얻는다. 구면에서는 $\mathrm{SO}(3)\to S^2$ 이 섬유가 원 $\mathrm{SO}(2)$ 인 주다발이다.

$H$ 의 표현 $V$ 로 만든 결합다발(associated bundle) $G\times_H V$ 의 단면 공간이 $H$ 의 표현에서 $G$ 의 표현을 만드는 유도표현(induced representation)이다.

## 불변 텐서장

$G/H$ 위의 $G$ 불변 텐서장은 등방표현의 불변 텐서와 일대일로 대응한다.

불변성과 추이성으로 점 $o$ 의 값이 모든 점의 값을 정한다. 거꾸로 점 $o$ 의 값을 왼쪽 곱으로 옮겨 정의할 때 잘 정의되는 조건이 $H$ 작용에 대한 불변성이다. 직관 절의 구면 계량이 이 대응의 예다.

$H$ 가 콤팩트하면 $G/H$ 에 $G$ 불변 [Riemann 계량](riemannian-metrics.md)이 있다.

$\mathfrak g/\mathfrak h$ 위의 내적 하나를 잡고 $H$ 의 [Haar 측도](haar-measure.md)로 평균하면 $H$ 불변 내적이 되고, 위 대응으로 불변 계량이 나온다.

# 활용

- [Grassmann 다양체](grassmannian.md)가 $\mathrm{O}(n)/(\mathrm{O}(k)\times\mathrm{O}(n-k))$ 다. 안정자가 콤팩트하므로 불변 계량이 있고, 그 계량으로 Grassmann 다양체가 콤팩트 [대칭공간](symmetric-spaces.md)이 된다.
- [Peter–Weyl 정리](peter-weyl.md)가 콤팩트군 위의 함수를 [행렬](matrices.md)계수로 분해한다. $G/H$ 에서는 $H$ 불변 벡터를 갖는 표현만 남고, 구면에서 이 분해가 [구면조화함수](spherical-harmonics.md)다.
- Haar 측도의 등질공간 판본이 $G/H$ 위의 불변 측도다. $H$ 가 콤팩트하면 불변 측도가 상수배를 빼고 하나이고, 이것으로 등질공간 위의 적분을 군 위의 적분으로 바꾼다.
- 모듈러 곡선(modular curve)이 $\mathrm{SL}(2,\mathbb R)/\mathrm{SO}(2)$ 를 이산 부분군으로 나눈 몫이다. 상반평면이 등질공간이고 그 위의 불변 계량이 쌍곡 계량이다.
- 대칭공간의 분류가 반단순 Lie 대수와 그 대합(involution)의 분류로 환원된다. 등방표현의 꼴이 곡률의 부호를 정한다.

[^1]: John M. Lee, *Introduction to Smooth Manifolds*, 2nd ed., Springer (2012), Ch. 21. 닫힌 부분군 정리, 잉여류 다양체의 구성, 등질공간의 특성이 이 장에 있다.

# 연관 문서

## 선수지식

- [Lie 군](lie-groups.md)

## 더 알아보기

- [Grassmann 다양체](grassmannian.md)
- [대칭공간](symmetric-spaces.md)

#differential_geometry #group_theory #linear_algebra #algebraic_topology
