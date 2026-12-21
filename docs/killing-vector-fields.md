# Killing 벡터장

# 개요

**Killing 벡터장(Killing vector field)** 은 그 방향으로 공간을 조금씩 밀어도 거리가 변하지 않는 [벡터장](vector-fields.md)이다. 구면을 한 축을 중심으로 돌리면 모든 점 사이의 거리가 그대로이고, 각 점에서 돌아가는 방향을 가리키는 화살표가 Killing 벡터장 하나를 이룬다. Killing 벡터장은 공간의 연속 대칭을 벡터장으로 적어, 대칭의 수를 세고 [측지선](geodesics.md)을 따라 보존되는 양을 얻는 데 쓴다.

# 직관

평면의 [극좌표](polar-coordinates.md) [Riemann 계량](riemannian-metrics.md) $ds^2=dr^2+r^2d\theta^2$ 에는 $\theta$ 가 미분으로만 들어가고 계수에는 나오지 않는다. 측지선의 Lagrange 함수 $\frac12(\dot r^2+r^2\dot\theta^2)$ 도 그러므로 $\partial L/\partial\theta=0$ 이고, Euler–Lagrange 방정식에서 $r^2\dot\theta$ 가 측지선을 따라 상수다. 이 보존량은 $\theta$ 방향으로 옮기는 변환이 계량을 그대로 둔다는 사실에서 나왔다.

좌표를 직교좌표로 바꾸면 계량 $dx^2+dy^2$ 의 계수에 $x,y$ 가 나오지 않아 두 평행이동은 보이지만, $\theta$ 방향의 회전은 좌표 하나를 옮기는 꼴로 보이지 않는다. 대칭은 좌표를 바꿔도 남아 있으므로 "계량의 계수에 나오지 않는 좌표" 대신 좌표를 쓰지 않는 조건이 있어야 한다. 옮기는 변환을 벡터장의 흐름으로 보고 그 흐름을 따라 계량의 변화율이 $0$ 이라고 적으면 된다.

# 정의

벡터장 $X$ 가 **Killing 벡터장**이라 함은

$$
\mathcal L_X g=0
$$

인 것이다. 여기서 $\mathcal L_X$ 는 $X$ 에 대한 [Lie 미분](lie-derivative.md)이다. 좌표로 쓰면 Levi-Civita 접속에 대해

$$
\nabla_iX_j+\nabla_jX_i=0
$$

이고, 이 식을 **Killing 방정식(Killing equation)** 이라 한다.

평면의 회전장 $X=-y\thinspace\partial\_x+x\thinspace\partial\_y$ 는 직관 절의 $\partial\_\theta$ 다. 성분이 $X\_1=-y$, $X\_2=x$ 이므로 $2\partial\_1X\_1=0$, $2\partial\_2X\_2=0$, $\partial\_1X\_2+\partial\_2X\_1=1-1=0$ 이고 Killing 벡터장이다. 평행이동 $\partial\_x$, $\partial\_y$ 도 Killing 벡터장이다. 확대장 $x\thinspace\partial\_x+y\thinspace\partial\_y$ 는 $2\partial\_1X\_1=2\ne 0$ 이므로 Killing 벡터장이 아니고, 그 흐름은 거리를 늘린다.

# 성질

## 측지선을 따르는 보존량

$X$ 가 Killing 벡터장이고 $\gamma$ 가 측지선이면 $g(X,\dot\gamma)$ 가 $\gamma$ 를 따라 상수다.

$$
\frac{d}{dt}g(X,\dot\gamma)=g(\nabla\_{\dot\gamma}X,\dot\gamma)+g(X,\nabla\_{\dot\gamma}\dot\gamma)
$$

위 식에서 둘째 항은 측지선 방정식으로 $0$ 이다. 첫째 항은 $\nabla_iX_j$ 의 반대칭성에 $\dot\gamma^i\dot\gamma^j$ 를 대입한 것이므로 $0$ 이다.

극좌표에서 $X=\partial\_\theta$ 를 넣으면 $g(X,\dot\gamma)=r^2\dot\theta$ 이고 위에서 본 보존량이다.

## Lie 대수 구조

Killing 벡터장 둘의 Lie 괄호가 다시 Killing 벡터장이므로 전체가 [Lie 대수](lie-algebras.md)를 이룬다. 완비 연결 다양체에서 이 Lie 대수는 [등거리변환군](isometry-groups.md)의 Lie 대수와 같고, 유한차원이다. 평면에서는 $\partial\_x$, $\partial\_y$, $-y\partial\_x+x\partial\_y$ 가 기저이고 $\lbrack\partial\_x,-y\partial\_x+x\partial\_y\rbrack=\partial\_y$ 다.

## 차원의 상한

연결된 $n$ 차원 Riemann 다양체의 Killing 벡터장은 $n(n+1)/2$ 차원을 넘지 않는다.

Killing 방정식을 한 번 더 미분하면 $\nabla\nabla X$ 가 곡률과 $X$ 로 적힌다. 그래서 연결 다양체에서는 한 점에서의 $X$ 와 $\nabla X$ 의 값이 $X$ 를 전체에서 정한다. 그 점에서 $X$ 의 성분이 $n$ 개, $\nabla_iX_j$ 가 반대칭이라 $n(n-1)/2$ 개이므로 합이 상한이다.[^1] 상한을 달성하면 단면곡률이 상수다. 평면은 $n=2$ 에서 상한 $3$ 을 달성한다. 거꾸로는 성립하지 않는다. 평탄 원환면 $\mathbb R^2/\mathbb Z^2$ 은 곡률이 $0$ 이지만 회전이 격자를 보존하지 않아 Killing 벡터장이 $\partial\_x$, $\partial\_y$ 가 펼치는 $2$ 차원뿐이다.

## Noether 전하와의 일치

측지선 흐름을 [여접다발](cotangent-bundle.md) 위의 [Hamilton 역학](hamiltonian-mechanics.md)으로 보면 $H(q,p)=\frac12g^{ij}p\_ip\_j$ 이고, Killing 벡터장이 만드는 변환이 $H$ 를 보존하는 대칭이다. [Noether 정리](noether-theorem.md)로 그 대칭에서 얻는 보존량, 곧 Noether 전하(Noether charge)가 $g(X,\dot\gamma)$ 다.

# 활용

- 측지선 방정식의 1차 적분을 얻는다. 보존량 하나마다 풀어야 할 방정식이 하나 줄어든다.
- 상수곡률 공간([공간형](space-forms.md))을 가려낸다. Killing 벡터장의 차원이 상한에 닿으면 단면곡률이 상수다.
- 등거리변환군의 차원을 계량에서 바로 읽는다. 일반적인 계량에서는 Killing 벡터장이 $0$ 뿐이다.

[^1]: Shoshichi Kobayashi, Katsumi Nomizu, *Foundations of Differential Geometry*, vol. 1, Interscience (1963), 6 장. Killing 벡터장의 Lie 대수와 차원 상한을 다룬다.

# 연관 문서

## 선수지식

- [Riemann 계량](riemannian-metrics.md)
- [Lie 미분](lie-derivative.md)

## 더 알아보기

- [등거리변환군](isometry-groups.md)

#differential_geometry #analysis
