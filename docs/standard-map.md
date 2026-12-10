# Chirikov 표준 사상

# 개요

**Chirikov 표준 사상(Chirikov standard map)** 은 축에 꽂혀 도는 막대를 일정한 간격으로 쳐서 돌릴 때, 한 번 친 직후의 각도와 회전 속도를 다음 번 친 직후의 값으로 보내는 사상이다. 치는 힘이 $0$ 이면 막대는 같은 속도로 영원히 돌고, 속도가 정해진 범위를 벗어나지 않는다. 힘을 조금씩 키우면 어느 세기에서 속도가 범위를 벗어나 위아래로 떠돌기 시작하는지가 물음이다.

표준 사상은 이 물음을 원환면 위의 넓이를 보존하는 사상으로 적고, 속도의 범위를 가두는 곡선이 남는지를 [Kolmogorov–Arnold–Moser 정리](kam-theorem.md)로 판정한다.

# 직관

막대의 각도를 $\theta$, 회전 속도를 $p$ 로 둔다. 막대를 칠 때마다 각도의 $\sin$ 에 비례하는 충격이 속도에 더해지고, 다음 번 칠 때까지 막대는 그 속도로 돈다. 친 직후의 값만 적으면 다음과 같다.

$$
p'=p+K\sin\theta,\qquad \theta'=\theta+p'
$$

$K=0$ 이면 $p$ 는 바뀌지 않고 $\theta$ 는 걸음마다 $p$ 만큼 돈다. 속도가 $p$ 인 점들은 가로선 하나 위에 머물고, 그 위에서 각도가 일정하게 늘어나는 [Poincaré 회전수](poincare-rotation-number.md) $p/2\pi$ 의 회전이 일어난다. 가로선 하나가 막대의 속도를 위아래로 가둔다.

아래 그림은 $\theta$ 와 $p$ 를 모두 $2\pi$ 로 나눈 나머지로 적어 정사각형에 그린 것이다. 출발점 마흔두 개에서 각각 $160$ 걸음을 찍었고 색은 출발점마다 다르다.

![왼쪽 K = 0.5 에서는 점들이 가로로 물결치는 곡선과 가운데의 타원 모양 섬 위에 놓이고, 오른쪽 K = 1.2 에서는 아래에서 위로 이어지는 곡선이 없이 점들이 흩어져 있고 섬 몇 개만 남는다](figures/standard-map-phase.svg)

$K=0.5$ 에서는 대부분의 궤도가 왼쪽 끝에서 오른쪽 끝까지 이어지는 물결 곡선 위에 머문다. 가로선이 조금 휘었을 뿐 속도를 가두는 곡선이 남았다. $K=1.2$ 에서는 그런 곡선이 보이지 않고, 한 궤도의 점들이 위아래로 넓게 흩어진다.

# 정의

## 표준 사상

$K\ge 0$ 에 대해 **Chirikov 표준 사상** $T\_K$ 는 [원환면](torus.md) $\mathbb T^2=(\mathbb R/2\pi\mathbb Z)^2$ 위에서 다음과 같이 정의된다.

$$
T_K(\theta,p)=\big(\theta+p+K\sin\theta,\thinspace p+K\sin\theta\big)\bmod 2\pi
$$

$K$ 는 치는 힘의 세기다. 직관 절의 식에서 $p'$ 를 $\theta'$ 에 대입한 것이다.

$\theta$ 를 $\mathbb R/2\pi\mathbb Z$ 에, $p$ 를 $\mathbb R$ 에 두고 같은 식을 쓰면 원기둥 위의 표준 사상이 된다. 속도가 몇 바퀴만큼 늘었는지를 보려면 이 판본을 쓴다.

## 회전 불변 곡선

$T\_K$ 로 자기 자신에게 가고, $\theta$ 가 한 바퀴 도는 동안 $p$ 방향으로 한 번만 지나는 닫힌 곡선 $p=g(\theta)$ 를 **회전 불변 곡선(rotational invariant circle)** 이라 한다. $K=0$ 의 가로선 $p=c$ 가 이것이고, 그림의 $K=0.5$ 에서 물결 곡선이 이것이다.

원기둥에서 회전 불변 곡선은 원기둥을 위아래 두 부분으로 가른다. 아래에서 출발한 궤도는 이 곡선을 넘지 못하므로 $p$ 가 모든 시간에 유계다.

# 성질

## 넓이 보존과 비틀림

$T\_K$ 의 도함수는 다음과 같다.

$$
dT_K=\begin{pmatrix}1+K\cos\theta&1\cr K\cos\theta&1\end{pmatrix}
$$

행렬식이 $(1+K\cos\theta)-K\cos\theta=1$ 이므로 $T\_K$ 는 넓이를 보존한다. 오른쪽 위 성분 $\partial\theta'/\partial p=1$ 이 $0$ 이 아니므로, 같은 세로선 위의 점이라도 $p$ 가 클수록 $\theta$ 가 더 많이 돈다. 이 성질을 **비틀림 조건(twist condition)** 이라 한다.

## 고정점과 그 안정성

$T\_K$ 의 고정점은 $\sin\theta=0$, $p=0$ 인 $(0,0)$ 과 $(\pi,0)$ 이다. 넓이를 보존하는 $2\times 2$ 행렬은 대각합의 절댓값이 $2$ 보다 크면 고윳값이 $\lambda$ 와 $1/\lambda$ 인 실수이고, $2$ 보다 작으면 단위원 위의 켤레 복소수다.

대각합은 $2+K\cos\theta$ 다. $(0,0)$ 에서는 $2+K\gt 2$ 이므로 한 방향으로 늘이고 다른 방향으로 줄이는 안장점이다. $(\pi,0)$ 에서는 $2-K$ 이므로 $0\lt K\lt 4$ 에서 회전하는 타원점이고, 그림의 두 판에서 $(\pi,0)$ 둘레의 큰 섬이 이 고정점을 감싼다.

## 작은 세기에서 남는 곡선

$K$ 가 충분히 작으면, 회전수 $\omega/2\pi$ 가 Diophantine 조건을 만족하는 가로선 $p=\omega$ 마다 그 가까이에 같은 회전수의 회전 불변 곡선이 있다.

넓이를 보존하고 비틀림 조건을 만족하는 고리 위의 사상에 대한 Kolmogorov–Arnold–Moser 정리를 Moser 비틀림 정리(Moser twist theorem)라 하고, 위 진술이 그 경우다. 조건을 만족하는 $\omega$ 는 측도로 거의 전부이므로, 작은 $K$ 에서 원환면의 대부분이 회전 불변 곡선으로 덮인다.

회전수가 유리수 $r/s$ 인 가로선은 남지 않는다. Poincaré–Birkhoff 정리(Poincaré–Birkhoff theorem)에 따라 그 자리에 주기 $s$ 인 궤도가 적어도 두 개 생기고, 그 가운데 타원점을 둘러싼 섬 $s$ 개가 사슬로 늘어선다. 그림의 $K=0.5$ 에서 $p=\pi$ 근처의 섬 두 개가 회전수 $1/2$ 의 사슬이다.

## 마지막 곡선과 큰 세기

세기를 키우면 회전 불변 곡선은 하나씩 사라진다. Greene 은 주기궤도의 안정성을 수치로 계산해, 마지막까지 남는 곡선의 회전수가 황금비에서 나오는 무리수이고 그 곡선이 $K\_c\approx 0.9716$ 에서 사라진다고 보고했다.[^1]

황금비는 [연분수](continued-fractions.md) 전개가 $\lbrack 1;1,1,1,\dots\rbrack$ 이어서 유리수로 가장 느리게 근사되는 수다. 그래서 그 회전수의 곡선은 유리수 회전수의 섬 사슬들에서 가장 멀다.

$K\gt 4/3$ 이면 회전 불변 곡선이 하나도 없다는 것은 Mather 가 증명했다.[^2] 이 경우 원기둥을 위아래로 가르는 곡선이 없다.

# 활용

- Hamilton 계의 단면. 자유도 $2$ 인 [Hamilton 역학](hamiltonian-mechanics.md)의 궤도를 에너지면 위의 단면에서 기록하면 넓이를 보존하는 비틀림 사상이 나온다. 표준 사상은 공명 하나 근처에서 이 단면 사상을 근사한 꼴이라, 단면에서 섬 사슬과 흩어진 궤도가 생기는 과정을 계산하는 모형으로 쓰인다.
- 가속기와 플라스마의 입자 궤도. 원형 가속기를 한 바퀴 도는 입자나 자기장 속의 전하가 주기적으로 받는 충격을 이 사상으로 적고, $K$ 가 $K\_c$ 를 넘는지로 입자가 유계 영역에 머무는지를 판정한다.[^3]
- 양자 걷어차인 회전자(quantum kicked rotor). 같은 계를 양자역학으로 풀면 고전 궤도가 위아래로 퍼지는 $K\gt K\_c$ 에서도 운동에너지의 증가가 유한 시간 뒤에 멈춘다. 이 현상을 동역학적 국소화(dynamical localization)라 한다.
- 수치 적분의 시험. 넓이를 보존하는 [심플렉틱 적분법](symplectic-integrators.md)이 긴 시간 동안 곡선을 얼마나 지키는지를 표준 사상의 알려진 구조와 비교한다.

[^1]: J. M. Greene, "A method for determining a stochastic transition", J. Math. Phys. 20 (1979), 1183–1201.
[^2]: J. N. Mather, "Nonexistence of invariant circles", Ergodic Theory Dynam. Systems 4 (1984), 301–309.
[^3]: B. V. Chirikov, "A universal instability of many-dimensional oscillator systems", Physics Reports 52 (1979), 263–379.

# 연관 문서

## 선수지식

- [Kolmogorov–Arnold–Moser 정리](kam-theorem.md)
- [Poincaré 회전수](poincare-rotation-number.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #analysis #measure_theory
