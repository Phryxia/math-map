# Hénon 사상

# 개요

**Hénon 사상(Hénon map)** 은 평면의 점 $(x,y)$ 를 $(1-ax^2+y,\thinspace bx)$ 로 보내는 사상이다. 원점에서 시작해 $a=1.4$, $b=0.3$ 으로 이 사상을 수만 번 되풀이하고 지나간 점을 모두 찍으면, 점들이 흩어지지 않고 가늘게 겹친 곡선 몇 가닥 위에 모인다. 그런데 그 곡선 위에서 점이 다음에 어디로 갈지는 처음 위치의 작은 차이에 따라 크게 달라진다.

이 사상은 넓이를 일정한 비율로 줄이면서 한 방향으로는 늘이고 접는다. 넓이가 줄어드는 비율은 Jacobi 행렬식으로, 고정점 근처의 움직임은 고윳값으로 계산되고, $a$ 가 클 때 남는 점들은 [Smale 말굽](smale-horseshoe.md)과 같은 $0$, $1$ 기호열로 적힌다.

# 직관

원점 $(0,0)$ 에서 시작해 $a=1.4$, $b=0.3$ 으로 사상을 적용하면 $(1,0)$, $(-0.4,0.3)$, $(1.076,-0.12)$, $(-0.741,0.323)$ 이 차례로 나온다. 처음 100 번을 버리고 그 뒤 6 만 번의 점을 찍은 것이 아래 그림이다.

![Hénon 사상의 점 6 만 개가 가늘게 겹친 말굽 모양의 곡선 위에 모인 그림. 고정점 P 는 곡선 위에, Q 는 곡선 밖 왼쪽 아래에 있다](figures/henon-map-attractor.svg)

사상은 세 단계로 나뉜다. $(x,y)\mapsto(x,\thinspace 1-ax^2+y)$ 는 각 세로줄을 위아래로 밀어 직사각형을 포물선 모양으로 휜다. $(x,y)\mapsto(bx,\thinspace y)$ 는 가로 방향을 $b$ 배로 줄인다. 마지막으로 $(x,y)\mapsto(y,x)$ 는 두 좌표를 맞바꾼다.

휘는 단계와 맞바꾸는 단계는 넓이를 바꾸지 않으므로 한 번 적용할 때마다 넓이는 $b=0.3$ 배가 된다.

넓이는 계속 줄어들지만 휘는 단계가 어느 방향으로는 길이를 늘이므로 점들은 한 점으로 모이지 않는다. 줄어드는 방향으로는 가늘어지고 늘어나는 방향으로는 길어져 접히므로, 그림처럼 가는 가닥이 여러 겹으로 포개진다.

# 정의

## Hénon 사상

실수 $a$ 와 $b\ne 0$ 에 대해 다음 사상을 Hénon 사상이라 한다.

$$
H_{a,b}(x,y)=(1-ax^2+y,\thinspace bx)
$$

$(u,v)=H_{a,b}(x,y)$ 이면 $x=v/b$ 이고 $y=u-1+av^2/b^2$ 이므로 $H_{a,b}$ 는 평면의 전단사이고 역사상도 다항식으로 적힌다. 직관 절의 그림은 $a=1.4$, $b=0.3$ 인 경우이고, M. Hénon 이 처음 계산해 보인 값이다[^1].

## Jacobi 행렬식

점 $(x,y)$ 에서 $H_{a,b}$ 의 [Jacobi 행렬](jacobian-matrix.md)은 다음 행렬이다.

$$
\begin{pmatrix}-2ax&1\cr b&0\end{pmatrix}
$$

행렬식은 어디서나 $-b$ 다. 그래서 넓이 $A$ 인 영역의 상의 넓이는 $\vert b\vert A$ 이고, $\vert b\vert\lt 1$ 이면 사상을 되풀이할수록 넓이가 줄어든다. 직관 절의 세 단계 분해에서 줄이는 단계의 배율 $b$ 가 이것이다.

# 성질

## 고정점

$H_{a,b}(x,y)=(x,y)$ 이면 $y=bx$ 이고 $x$ 는 다음 이차방정식의 근이다.

$$
ax^2+(1-b)x-1=0
$$

$(1-b)^2+4a\gt 0$ 이면 고정점이 둘이다. $a=1.4$, $b=0.3$ 에서는 $P\approx(0.631,0.189)$ 와 $Q\approx(-1.131,-0.339)$ 다.

고정점에서 Jacobi 행렬의 [고윳값](eigenvalues.md)은 $\lambda^2+2ax\lambda-b=0$ 의 근이다. $P$ 에서는 $0.156$ 과 $-1.924$ 이므로 한 방향으로는 줄이고 다른 방향으로는 늘인다. 이런 고정점을 안장점(saddle point)이라 하고, 그림에서 $P$ 는 점들이 모인 곡선 위에 있다. $Q$ 에서는 $3.260$ 과 $-0.092$ 이고 그림의 곡선에서 떨어져 있다.

## b 가 0 일 때의 로지스틱 사상

$b=0$ 이면 사상은 $(x,y)\mapsto(1-ax^2,\thinspace 0)$ 이라 $x$ 좌표는 구간 사상 $x\mapsto 1-ax^2$ 을 따른다. $z=-ax$ 로 바꾸면 이 사상은 $z\mapsto z^2-a$ 가 되고, [로지스틱 사상](logistic-map.md) $x\mapsto rx(1-x)$ 도 일차 치환으로 같은 꼴 $z\mapsto z^2+c$ 로 바뀐다. 그래서 Hénon 사상은 $b$ 를 $0$ 에서 조금 키워 로지스틱 사상을 가역인 평면 사상으로 만든 것이다.

## 말굽

$a$ 가 충분히 크면, 모든 정수 $n$ 에 대해 $H_{a,b}^n(p)$ 가 유계로 남는 점 $p$ 전체 $\Lambda$ 위에서 Hénon 사상은 두 기호 $\lbrace 0,1\rbrace^{\mathbb Z}$ 의 이동 사상과 위상적 켤레다. R. Devaney 와 Z. Nitecki 가 $b$ 마다 정해지는 문턱값보다 $a$ 가 큰 경우에 이것을 증명했다[^2]. 큰 정사각형이 사상으로 길게 늘어나고 휘어 자기 자신을 두 번 가로지르므로, Smale 말굽의 두 가로 띠와 두 세로 띠가 그대로 나타난다.

이 범위에서 $H_{a,b}^n(p)=p$ 인 점은 궤도가 유계라 $\Lambda$ 에 있으므로, Smale 말굽에서와 같이 정확히 $2^n$ 개다. $\Lambda$ 밖의 점은 앞으로나 뒤로 되풀이할 때 무한대로 달아난다.

## 이상한 끌개

M. Benedicks 와 L. Carleson 은 $b\gt 0$ 이 충분히 작을 때, 양의 측도를 갖는 $a$ 의 집합에서 Hénon 사상이 끌개를 갖고 그 끌개 위의 어느 궤도에서는 길이의 늘어남이 지수적으로 커진다는 것을 증명했다[^3]. 이런 끌개를 **이상한 끌개(strange attractor)** 라 한다. 증명은 $b=0$ 의 로지스틱 사상에서 꼭짓점의 궤도를 통제하는 방법을 평면 사상으로 옮긴 것이다.

# 활용

- 이상한 끌개의 표준 예. 3차원 미분방정식인 [Lorenz 방정식](lorenz-system.md)의 끌개를 한 단면에서 본 모양을 본뜨려고 Hénon 이 이 사상을 놓았고, 미분방정식을 풀지 않고도 같은 현상을 수만 걸음 계산할 수 있다.
- 복소 동역학. $x,y$ 를 복소수로 두면 Hénon 사상은 $\mathbb C^2$ 의 다항식 자기동형사상이 되고, 한 변수 다항식의 [Julia 집합](julia-set.md)에 해당하는 집합을 두 변수에서 정의하는 예로 쓰인다.

[^1]: M. Hénon, "A two-dimensional mapping with a strange attractor", Communications in Mathematical Physics 50 (1976), 69–77.

[^2]: R. Devaney, Z. Nitecki, "Shift automorphisms in the Hénon mapping", Communications in Mathematical Physics 67 (1979), 137–146.

[^3]: M. Benedicks, L. Carleson, "The dynamics of the Hénon map", Annals of Mathematics 133 (1991), 73–169.

# 연관 문서

## 선수지식

- [로지스틱 사상](logistic-map.md)
- [Smale 말굽](smale-horseshoe.md)

## 더 알아보기

아직 연결한 문서가 없다.

#topology #analysis #measure_theory
