# Chow–Rashevskii 정리

# 개요

**Chow–Rashevskii 정리(Chow–Rashevskii theorem)** 는 몇 방향으로만 움직일 수 있어도 그 방향들의 Lie 괄호가 모든 방향을 채우면 어느 두 점도 허용된 방향의 곡선으로 이어진다는 정리다. 자동차는 옆으로 바로 움직이지 못하지만 앞뒤로 움직이며 핸들을 꺾어 옆 칸에 주차한다. 허용된 움직임만으로 어디까지 갈 수 있는가가 물음이다. 이 정리는 허용된 방향과 그 괄호가 생성하는 공간의 차원으로 답한다.

# 직관

공간 $(x_1,x_2,x_3)$ 에서 두 움직임만 허용한다. 첫째는 $g_1=(1,0,-x_2)$ 방향, 둘째는 $g_2=(0,1,x_1)$ 방향이다. 원점에서 $x_3$ 축 방향 $(0,0,1)$ 은 $g_1$, $g_2$ 의 일차결합이 아니어서 바로 갈 수 없다.

원점에서 $g_1$ 로 시간 $\varepsilon$, $g_2$ 로 $\varepsilon$, $-g_1$ 로 $\varepsilon$, $-g_2$ 로 $\varepsilon$ 움직인다. 첫 걸음 뒤 $(\varepsilon,0,0)$, 둘째 뒤 $(\varepsilon,\varepsilon,\varepsilon^2)$, 셋째 뒤 $(0,\varepsilon,2\varepsilon^2)$, 넷째 뒤 $(0,0,2\varepsilon^2)$ 이다. 네 걸음 만에 $x_3$ 축으로 $2\varepsilon^2$ 만큼 갔다.

이 변위는 [벡터장](vector-fields.md)의 Lie 괄호 $\lbrack g_1,g_2\rbrack=(0,0,2)$ 에 $\varepsilon^2$ 을 곱한 것이다. 괄호가 새 방향을 주면 작은 고리를 돌아 그 방향으로 갈 수 있다.

# 정의

## 분포와 수평 곡선

다양체 $M$ 의 [Frobenius 적분가능성 정리](frobenius-integrability-theorem.md) 문서의 분포 $D$ 는 각 점의 접공간의 부분공간을 매끄럽게 고른 것이다. 조각마다 매끄러운 곡선 $\gamma$ 가 모든 시각에서 $\gamma^\prime(t)\in D$ 이면 **수평 곡선(horizontal curve)** 이라 한다. 직관 절에서는 $D$ 가 $g_1$, $g_2$ 로 생성되고, 네 걸음 경로가 수평 곡선이다.

## 괄호 생성 조건

$D$ 의 벡터장들과 그 거듭된 Lie 괄호가 각 점에서 접공간 전체를 생성하면 $D$ 가 **괄호 생성(bracket generating)** 이라 한다. 직관 절의 $D$ 는 $g_1,g_2,\lbrack g_1,g_2\rbrack$ 이 모든 점에서 $\mathbb R^3$ 을 생성하므로 괄호 생성이다.

# 성질

## 정리의 진술

$M$ 이 연결 다양체이고 $D$ 가 괄호 생성이면, $M$ 의 어느 두 점도 수평 곡선으로 이어진다[^1].

증명의 요지. 한 점에서 수평 곡선으로 닿는 점들의 집합이 열린 집합임을 보인다. 직관 절처럼 흐름을 차례로 합성한 사상의 상이 괄호 방향으로도 퍼지므로, 괄호 생성 조건에서 그 상이 점의 근방을 덮는다. 닿는 점들의 집합과 그 여집합이 모두 열려 있으므로 연결성으로 전체다.

## Frobenius 정리와의 대비

$D$ 가 대합이면, 곧 $D$ 의 벡터장끼리의 괄호가 다시 $D$ 에 들면, Frobenius 정리로 수평 곡선은 한 적분다양체를 벗어나지 못한다. 괄호 생성은 그 반대 극단이다. 괄호가 새 방향을 계속 만들어 모든 방향을 채운다.

## 부분 Riemann 거리

$D$ 에 내적을 주고 두 점 사이 수평 곡선의 길이의 하한을 **부분 Riemann 거리(sub-Riemannian distance)** 라 한다. 정리로 이 거리는 유한하고 다양체의 위상을 준다. 직관 절에서 원점과 $(0,0,h)$ 의 거리는 $\sqrt{\vert h\vert}$ 의 상수배다. $2\varepsilon^2=h$ 인 네 걸음 경로의 길이가 $4\varepsilon$ 이기 때문이다.

# 활용

- 비홀로노믹 제어. [Brockett 조건](brockett-condition.md) 문서의 비홀로노믹 적분기가 직관 절의 계다. 이 정리로 이 계는 가제어이지만, Brockett 조건을 어겨 매끄러운 되먹임으로는 원점에 안정화되지 않는다.
- [Hörmander 정리](hormander-theorem.md). Hörmander 정리는 같은 괄호 조건에서 작용소 $\sum_iX_i^2$ 가 저타원임을 준다. 괄호 생성 분포 위의 [Brown 운동](brownian-motion.md)은 매끄러운 밀도를 갖고 모든 점의 근방에 양의 확률로 닿는다.
- [Heisenberg 군](heisenberg-group.md). 직관 절의 공간에 괄호와 맞는 곱셈을 주면 Heisenberg 군이고, 그 위의 부분 Riemann 거리가 가장 간단한 Carnot–Carathéodory 거리(Carnot–Carathéodory distance)다.

[^1]: A. Agrachev, D. Barilari, U. Boscain, *A Comprehensive Introduction to Sub-Riemannian Geometry*, Cambridge University Press (2020), 3장.

# 연관 문서

## 선수지식

- [Frobenius 적분가능성 정리](frobenius-integrability-theorem.md)

## 더 알아보기

- [Heisenberg 군](heisenberg-group.md)

#differential_geometry #analysis #optimization
