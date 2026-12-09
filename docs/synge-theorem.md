# Synge 정리

# 개요

**Synge 정리(Synge's theorem)** 는 모든 방향으로 양의 곡률을 갖는 짝수 차원의 닫힌 가향 다양체에서는 모든 고리가 한 점으로 줄어든다는 정리다. 평평한 원환면에 감긴 고리는 아무리 움직여도 짧아지지 않지만, 구면의 적도는 북쪽으로 조금 밀면 더 짧은 위도선이 된다. 양의 곡률은 가장 짧은 고리를 더 짧게 만드는 방향이 있게 하고, Synge 정리는 차원이 짝수이면 그 방향이 반드시 있다는 데서 고리가 줄어들지 않는 경우를 없앤다.

# 직관

단위구면의 적도는 길이가 $2\pi$ 인 닫힌 [측지선](geodesics.md)이다. 적도의 모든 점을 북쪽으로 같은 각 $\theta$ 만큼 밀면 위도 $\theta$ 의 원이 되고, 그 길이는 $2\pi\cos\theta$ 로 $2\pi$ 보다 짧다. 적도는 가장 짧은 고리가 아니어서 계속 밀면 북극 한 점으로 줄어든다.

평평한 원환면 $\mathbb R^2/\mathbb Z^2$ 에서 가로 방향 고리를 세로로 밀면 길이가 $1$ 로 그대로다. 곡률이 $0$ 이어서 밀어도 짧아지지 않고, 이 고리는 한 점으로 줄어들지 않는다.

적도를 북쪽으로 미는 방향은 적도를 한 바퀴 돌아와도 북쪽이다. 고리를 밀 때는 한 바퀴 돌아와서 처음 방향과 맞는 미는 방향이 있어야 한다. 차원이 짝수이고 다양체가 가향이면 그런 방향이 늘 있다.

# 정의

$M$ 은 $n$ 차원의 콤팩트 [Riemann 다양체](riemannian-metrics.md)다. 닫힌 측지선 $\gamma$ 를 따라 벡터를 평행 이동(parallel transport)해 한 바퀴 돌아오면, $\gamma$ 에 수직인 $n-1$ 차원 공간의 직교 변환 $P$ 가 생긴다. 이 $P$ 를 $\gamma$ 의 **홀로노미(holonomy)** 라 한다. 단위구면의 적도에서 북쪽을 가리키는 벡터는 한 바퀴 돌아와도 북쪽이므로 $P$ 가 항등이다.

$M$ 의 단면곡률(sectional curvature)이 모든 점의 모든 $2$ 차원 접평면에서 양수이면 $\mathrm{sec}\gt 0$ 으로 쓴다. 단위구면과 [실사영공간](real-projective-space.md)은 $\mathrm{sec}=1$ 이고 평평한 원환면은 $\mathrm{sec}=0$ 이다.

Synge 정리는 다음 두 진술이다.[^1] $M$ 이 콤팩트이고 $\mathrm{sec}\gt 0$ 이라 하자.

1. $n$ 이 짝수이고 $M$ 이 가향(orientable)이면 $M$ 은 단순연결(simply connected)이다.
2. $n$ 이 홀수이면 $M$ 은 가향이다.

단순연결은 [기본군](fundamental-group.md)이 자명하다는 것이다. 단위구면은 단순연결이고 실사영평면은 그렇지 않다.

# 성질

## 증명의 요지

$M$ 이 단순연결이 아니면 한 점으로 줄어들지 않는 고리가 있고, 그런 고리들 가운데 가장 짧은 것이 닫힌 측지선 $\gamma$ 로 나온다. $M$ 이 콤팩트이므로 이 최단 고리가 존재한다.

$M$ 이 가향이면 홀로노미 $P$ 는 행렬식이 $1$ 이다. $n$ 이 짝수이면 $P$ 는 홀수 차원 공간의 회전이고, 홀수 차원 회전은 고윳값 $1$ 을 가지므로 $Pv=v$ 인 단위벡터 $v$ 가 있다. $v$ 를 평행 이동한 벡터장 $V$ 는 한 바퀴 돌아 자기 자신으로 닫힌다.

$\gamma$ 를 $V$ 방향으로 밀 때 길이의 2차 변분은 다음과 같다.

$$
L''(0)=-\int_0^L\mathrm{sec}(\gamma',V)\thinspace ds\lt 0
$$

그래서 $\gamma$ 근처에 더 짧은 고리가 있고 그 고리도 같은 꼴로 줄어들지 않는다. 이것은 $\gamma$ 가 가장 짧다는 데 어긋난다.

$n$ 이 홀수인 경우는 방향을 뒤집는 고리를 가장 짧게 잡는다. 그 홀로노미는 짝수 차원 공간의 직교 변환이고 행렬식이 $-1$ 이므로 고윳값 $1$ 을 갖는다. 같은 2차 변분으로 모순이 나온다.

## 조건이 필요한 예

- 실사영평면 $\mathbb{RP}^2$ 는 $2$ 차원이고 $\mathrm{sec}=1$ 이지만 기본군이 $\mathbb Z/2$ 다. 가향이 아니므로 첫 진술의 가정을 만족하지 않는다.
- 실사영공간 $\mathbb{RP}^3$ 은 $3$ 차원이고 가향이며 $\mathrm{sec}=1$ 이지만 기본군이 $\mathbb Z/2$ 다. 홀수 차원에서는 가향이어도 단순연결이 아닐 수 있다. [렌즈 공간](lens-spaces.md)은 기본군이 $\mathbb Z/p$ 인 같은 꼴의 예다.
- 평평한 원환면은 가향이고 $2$ 차원이지만 $\mathrm{sec}=0$ 이어서 2차 변분이 $0$ 이고, 기본군이 $\mathbb Z^2$ 다.

## 짝수 차원의 기본군

$n$ 이 짝수이고 $\mathrm{sec}\gt 0$ 인 콤팩트 다양체 $M$ 이 가향이 아니면, 가향 이중덮개는 첫 진술로 단순연결이다. 그래서 $M$ 의 기본군은 $\mathbb Z/2$ 다. 짝수 차원에서 $\mathrm{sec}\gt 0$ 인 콤팩트 다양체의 기본군은 자명하거나 $\mathbb Z/2$ 다.

# 활용

- [측지선의 비교정리](geodesic-comparison-theorems.md)의 Bonnet–Myers 정리로 Ricci 곡률이 양인 콤팩트 다양체의 기본군은 유한하다. 단면곡률이 양이고 차원이 짝수이면 Synge 정리로 기본군이 자명하거나 $\mathbb Z/2$ 다.
- Weinstein 고정점 정리(Weinstein's fixed point theorem). $\mathrm{sec}\gt 0$ 인 콤팩트 가향 다양체의 등거리변환이 $n$ 이 짝수일 때 방향을 보존하거나 $n$ 이 홀수일 때 방향을 뒤집으면 고정점을 갖는다.[^2] 증명은 점과 그 상을 잇는 최단 측지선에 같은 2차 변분을 쓴다. Synge 정리는 덮개 변환에 이 정리를 쓴 경우다.

[^1]: J. L. Synge, "On the connectivity of spaces of positive curvature", *Quarterly Journal of Mathematics* 7, 1936, pp. 316–320.
[^2]: A. Weinstein, "A fixed point theorem for positively curved manifolds", *Journal of Mathematics and Mechanics* 18, 1968, pp. 149–153.

# 연관 문서

## 선수지식

- [측지선의 비교정리](geodesic-comparison-theorems.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #topology
