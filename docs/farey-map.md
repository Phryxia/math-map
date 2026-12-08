# Farey 사상

# 개요

**Farey 사상(Farey map)** 은 [연분수](continued-fractions.md) 전개의 첫 부분몫을 $1$ 씩 줄이는 구간 $\lbrack 0,1\rbrack$ 위의 변환이다. [Gauss 사상](gauss-map.md)은 첫 부분몫을 통째로 떼어 내므로 $3/7=\lbrack 0;2,3\rbrack$ 을 한 걸음에 $1/3=\lbrack 0;3\rbrack$ 으로 보낸다. 부분몫을 한 칸씩 줄이는 더 느린 걸음으로 나누면 걸음마다 무엇이 일어나는지가 물음이다.

Farey 사상은 그 느린 걸음이고, [Stern–Brocot 나무](stern-brocot-tree.md)에서 경로의 첫 글자를 지우는 일과 같다. 걸음이 느린 대가로 이 사상의 불변 측도는 $0$ 근처에서 무한히 커진다.

# 직관

$3/7=\lbrack 0;2,3\rbrack$ 에서 시작한다. 첫 부분몫이 $2$ 이므로 한 걸음에 $1$ 만 줄여 $\lbrack 0;1,3\rbrack=3/4$ 으로 간다. 다음 걸음은 첫 부분몫이 $1$ 이라 그것을 떼어 내 $\lbrack 0;3\rbrack=1/3$ 으로 간다. 이어서 $1/2$, $1$, $0$ 을 거친다.

$$
\frac37\to\frac34\to\frac13\to\frac12\to 1\to 0
$$

Gauss 사상은 같은 수를 $3/7\to 1/3\to 0$ 으로 보낸다. Farey 사상의 두 걸음이 Gauss 사상의 한 걸음과 같고, 그 횟수 $2$ 가 첫 부분몫이다.

$0$ 에 가까운 수는 첫 부분몫이 크다. $1/100=\lbrack 0;100\rbrack$ 은 Farey 사상으로 $1/99,1/98,\dots$ 을 거쳐 $99$ 걸음 뒤에야 $1$ 에 닿는다. 궤도가 $0$ 근처에 오래 머무는 것이 이 사상의 특징이다.

# 정의

Farey 사상 $F:\lbrack 0,1\rbrack\to\lbrack 0,1\rbrack$ 은 다음과 같다[^1].

$$
F(x)=\begin{cases}\dfrac{x}{1-x} & 0\le x\le\dfrac12\cr\dfrac{1-x}{x} & \dfrac12\lt x\le 1\end{cases}
$$

$x=\lbrack 0;a_1,a_2,\dots\rbrack$ 이면 $x\le 1/2$ 인 것은 $a_1\ge 2$ 인 것과 같다. 이때 $F(x)=\lbrack 0;a_1-1,a_2,\dots\rbrack$ 이다. $a_1=1$ 이면 $F(x)=\lbrack 0;a_2,a_3,\dots\rbrack$ 이다.

직관 절의 $F(3/7)=(3/7)/(4/7)=3/4$ 와 $F(3/4)=(1/4)/(3/4)=1/3$ 이 이 규칙을 따른다. $\sqrt 2-1=\lbrack 0;2,2,2,\dots\rbrack$ 은 $1/\sqrt 2=\lbrack 0;1,2,2,\dots\rbrack$ 으로 갔다가 다시 $\sqrt 2-1$ 로 돌아오는 주기 $2$ 의 점이다.

# 성질

## Gauss 사상과의 관계

Gauss 사상을 $G$ 로 적으면 $x\ne 0$ 에서 다음이 성립한다.

$$
G(x)=F^{a_1(x)}(x)
$$

$F$ 를 $a_1-1$ 번 쓰면 첫 부분몫이 $1$ 이 되고, 한 번 더 쓰면 그 $1$ 이 떨어지기 때문이다. $G$ 는 $F$ 의 궤도에서 $(1/2,1\rbrack$ 에 들어온 다음 걸음만 골라 모은 사상이다.

## Stern–Brocot 나무와 텐트 사상

$(0,1)$ 의 수를 Stern–Brocot 나무에서 $1/2$ 부터 찾아가는 경로를 $L$ 과 $R$ 의 열로 적는다. $F$ 는 이 경로의 첫 글자를 지우고, 첫 글자가 $R$ 이었으면 남은 글자의 $L$ 과 $R$ 을 맞바꾼다.

[Minkowski 물음표 함수](minkowski-question-mark.md) $?$ 는 이 경로를 이진 전개로 옮기므로 다음 등식이 성립한다.

$$
?\circ F=T\circ ?,\qquad T(y)=\min(2y,\thinspace 2-2y)
$$

$T$ 는 텐트 사상(tent map)이다. $F$ 와 $T$ 는 위상적으로 켤레이고, 주기점의 개수와 궤도의 순서 구조가 같다.

## 무한 불변 측도

밀도 $h(x)=1/x$ 로 주는 측도 $\nu(A)=\int_A dx/x$ 는 $F$ 로 보존된다[^1].

증명의 요지. $y$ 의 두 역상은 $y/(1+y)$ 와 $1/(1+y)$ 이고, 두 점에서 $\vert F'\vert$ 은 모두 $(1+y)^2$ 이다. 밀도가 보존된다는 등식은 다음과 같고 실제로 성립한다.

$$
\frac{h\left(\frac{y}{1+y}\right)+h\left(\frac{1}{1+y}\right)}{(1+y)^2}=\frac{\frac{1+y}{y}+(1+y)}{(1+y)^2}=\frac1y
$$

$\int_0^1 dx/x$ 는 무한대이므로 $\nu$ 는 확률측도로 정규화되지 않는다. $F'(0)=1$ 이라 $0$ 근처의 점이 천천히 밀려나는 것이 그 원인이다. Gauss 측도와 달리 Lebesgue 측도에 대해 절대연속인 불변 확률측도는 없다.

# 활용

- 간헐성(intermittency)의 예. 기울기가 $1$ 인 고정점 근처에 오래 머물다 빠져나오는 동역학의 표준 모형이고, 무한 측도 에르고딕 이론의 예로 쓰인다.
- 연분수 알고리즘의 느린 판본. 부분몫을 한 칸씩 줄이는 걸음은 [유클리드 알고리즘](euclidean-algorithm.md)에서 나눗셈 대신 뺄셈을 한 번씩 하는 것과 같다.
- Minkowski 물음표 함수의 함수 방정식. $?$ 의 두 함수 방정식은 $?\circ F=T\circ ?$ 를 두 가지로 나누어 적은 것이다.

[^1]: S. Isola, "On the spectrum of Farey and Gauss maps", Nonlinearity 15 (2002), 1521–1539.

# 연관 문서

## 선수지식

- [Gauss 사상](gauss-map.md)
- [Minkowski 물음표 함수](minkowski-question-mark.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #measure_theory #analysis
