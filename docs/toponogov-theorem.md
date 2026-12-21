# Toponogov 비교 정리

# 개요

**Toponogov 비교 정리(Toponogov comparison theorem)** 는 휘어진 공간에 그린 측지선 삼각형이, 곡률이 일정한 공간에 변의 길이를 같게 그린 삼각형보다 얼마나 뚱뚱하거나 홀쭉한지를 곡률의 하한으로 정하는 정리다. 지구본에 북극과 적도 위의 두 점을 꼭짓점으로 세 각이 모두 직각인 삼각형을 그릴 수 있지만, 평면에 같은 변의 길이로 그린 삼각형은 각이 모두 $60^\circ$ 다. 곡률이 $0$ 이상인 공간에서는 삼각형의 각이 늘 평면 삼각형의 각 이상이고, 이 정리는 그 부등식을 써서 공간 전체의 모양을 거리 계산만으로 알아낸다.

# 직관

단위구면에서 북극 $N$ 과 적도 위의 두 점 $A$, $B$ 를 경도가 $90^\circ$ 차이 나게 잡는다. 세 변 $NA$, $NB$, $AB$ 는 모두 길이가 $\pi/2$ 인 대원의 호이고, 세 꼭짓점의 각은 모두 직각이다.

평면에 변의 길이가 $\pi/2$ 인 정삼각형을 그리면 각은 모두 $60^\circ$ 다. 구면 삼각형의 각 $90^\circ$ 가 평면 삼각형의 각 $60^\circ$ 보다 크다.

같은 비교를 두 변과 끼인각으로 할 수도 있다. $N$ 에서 길이 $\pi/2$ 인 두 변이 직각을 이루면, 구면에서 두 끝점 $A$, $B$ 사이의 거리는 $\pi/2$ 다. 평면에서 길이 $\pi/2$ 인 두 변이 직각을 이루면 두 끝점 사이의 거리는 $\sqrt2\cdot\pi/2$ 이고 이것이 더 길다. 곡률이 양수이면 측지선들이 모이므로 벌린 두 변의 끝이 평면에서보다 가깝다.

# 정의

## 측지선 삼각형과 비교 삼각형

완비 [Riemann 다양체](riemannian-metrics.md) $M$ 의 세 점 $p,q,r$ 을 최단 [측지선](geodesics.md) 세 개로 이은 것을 **측지선 삼각형(geodesic triangle)** 이라 한다. 단면곡률이 상수 $\kappa$ 인 2차원 단순연결 공간 $M\_\kappa^2$ 에서 세 변의 길이가 같은 삼각형을 그 **비교 삼각형(comparison triangle)** 이라 한다. $\kappa\gt0$ 이면 둘레가 $2\pi/\sqrt\kappa$ 이하일 때 비교 삼각형이 존재한다. $M\_1^2$ 는 단위구면, $M\_0^2$ 는 평면, $M\_{-1}^2$ 는 [쌍곡평면](hyperbolic-plane.md)이다.

직관 절의 구면 삼각형은 $M=S^2$ 의 측지선 삼각형이고, 그 $\kappa=0$ 비교 삼각형은 변의 길이가 $\pi/2$ 인 평면 정삼각형이다.

## 경첩

한 점 $p$ 에서 나가는 최단 측지선 두 개와 그 사이의 각을 **경첩(hinge)** 이라 한다. $M\_\kappa^2$ 에서 두 변의 길이와 끼인각이 같은 경첩을 비교 경첩이라 한다. 직관 절의 $N$ 에서 나가는 두 변과 직각이 경첩이다.

# 성질

## Toponogov 비교 정리

$M$ 이 완비이고 단면곡률이 $\mathrm{sec}\ge\kappa$ 이면 다음 두 진술이 성립하고, 둘은 서로 동치다.[^1]

- 각 판본. 측지선 삼각형의 각 꼭짓점의 각은 비교 삼각형의 대응하는 각 이상이다.
- 경첩 판본. 경첩의 두 끝점 사이의 $M$ 에서의 거리는 비교 경첩의 두 끝점 사이의 거리 이하다.

직관 절에서 $\kappa=0$ 으로 두면 각은 $90^\circ\ge60^\circ$ 이고 거리는 $\pi/2\le\sqrt2\cdot\pi/2$ 다.

증명의 요지. 아주 작은 삼각형에서는 [측지선의 비교정리](geodesic-comparison-theorems.md)의 Rauch 비교정리로 측지선이 벌어지는 정도를 모형 공간과 견주어 부등식을 얻는다. 큰 삼각형은 작은 삼각형으로 잘게 나누고, 비교 삼각형을 이어 붙이는 Alexandrov 의 보조정리로 부등식을 큰 삼각형까지 넓힌다.

## 거리함수의 오목성

경첩 판본에서 $\kappa=0$ 이면, 단위속력 최단 측지선 $\sigma(t)$ 와 점 $p$ 에 대해 $d(p,\sigma(t))^2-t^2$ 가 $t$ 에 대해 오목하다. 평면에서는 이 함수가 일차함수다. 곡률이 $0$ 이상인 공간의 거리함수를 다룰 때 이 꼴을 쓴다.

## 곡률의 상한

$\mathrm{sec}\le\kappa$ 인 쪽은 부등식이 뒤집혀 삼각형이 비교 삼각형보다 홀쭉하지만, 대역적으로는 단순연결 조건이 필요하다. 단순연결이고 완비이며 $\mathrm{sec}\le0$ 인 다양체에서 모든 측지선 삼각형이 평면 비교 삼각형보다 홀쭉하다는 것은 Cartan–Hadamard 정리의 상황에서 성립하고, 이 성질을 공리로 삼은 거리 공간이 [CAT(0) 공간](cat0-spaces.md)(Cartan–Alexandrov–Toponogov space)이다.

# 활용

- 지름 구면 정리. $\mathrm{sec}\ge1$ 이고 지름이 $\pi/2$ 보다 큰 닫힌 다양체는 구면과 위상동형이라는 Grove–Shiohama 정리(Grove–Shiohama diameter sphere theorem)는, 가장 먼 두 점 $p,q$ 를 잡고 $p$ 에서 잰 거리함수가 $p$ 와 $q$ 밖에서 임계점을 갖지 않음을 경첩 판본으로 보여 증명된다.
- 분해 정리. $\mathrm{sec}\ge0$ 인 완비 다양체가 양쪽으로 끝없이 최단인 측지선을 가지면 $N\times\mathbb R$ 로 등거리 분해된다는 정리를 Toponogov 가 이 비교로 증명했고, Cheeger 와 Gromoll 이 조건을 $\mathrm{Ric}\ge0$ 으로 약하게 했다.
- [영혼 정리](soul-theorem.md). $\mathrm{sec}\ge0$ 인 완비 비콤팩트 다양체가 닫힌 전측지 부분다양체 하나의 법다발과 미분동형이라는 Cheeger–Gromoll 의 정리 증명에서, 거리함수의 오목성을 경첩 판본으로 얻는다.
- [Alexandrov 공간](alexandrov-spaces.md). 각 판본을 다양체가 아닌 거리 공간의 정의로 쓴 것이 곡률이 아래로 유계인 Alexandrov 공간이고, 곡률이 아래로 유계인 다양체 열의 Gromov–Hausdorff 극한이 이런 공간이다.

[^1]: Jeff Cheeger, David G. Ebin, *Comparison Theorems in Riemannian Geometry*, North-Holland, 1975, 2 장.

# 연관 문서

## 선수지식

- [측지선의 비교정리](geodesic-comparison-theorems.md)

## 더 알아보기

- [CAT(0) 공간](cat0-spaces.md)
- [Alexandrov 공간](alexandrov-spaces.md)
- [영혼 정리](soul-theorem.md)

#differential_geometry #topology
