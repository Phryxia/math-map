# Volterra 함수

# 개요

**Volterra 함수(Volterra's function)** 는 모든 점에서 미분 가능하고 도함수가 유계인데, 그 도함수가 [Riemann 적분](riemann-integral.md) 가능하지 않은 함수다. 움직이는 점의 속도 $v(t)$ 를 알 때 위치의 변화는 넓이 $\int_0^1 v(t)\thinspace dt$ 로 구한다. 속도가 모든 시각에 정해져 있고 크기도 $3$ 을 넘지 않는데 이 넓이가 Riemann 적분으로 정해지지 않는 경우가 있는가가 물음이다.

Volterra 함수는 그런 위치 함수를 직접 만들어 답한다. 도함수가 불연속인 점을 길이가 양수인 집합에 깔면 Riemann 적분이 실패하고, 넓이는 [Lebesgue 적분](lebesgue-integral.md)으로만 구해진다.

# 직관

[미적분학의 기본 정리](fundamental-calculus.md)의 제2 형태는 $G'=f$ 이고 $f$ 가 Riemann 적분 가능할 때 $\int_a^b f=G(b)-G(a)$ 라고 한다. 적분 가능하다는 가정을 빼도 되는지 보려면, 미분 가능한 $G$ 의 도함수가 적분 가능하지 않은 예를 찾아야 한다.

$g(t)=t^2\sin(1/t)$, $g(0)=0$ 으로 두면 $g$ 는 모든 점에서 미분 가능하다. 도함수는 $t\ne 0$ 에서 $2t\sin(1/t)-\cos(1/t)$ 이고 $t=0$ 에서 $0$ 이다. $t\to 0$ 일 때 $\cos(1/t)$ 가 $-1$ 과 $1$ 사이를 오가므로 $g'$ 은 $0$ 에서 불연속이다. 불연속점이 한 점뿐이므로 $g'$ 은 아직 적분 가능하다.

불연속점을 늘리려고 $g$ 의 복사본을 여러 점에 붙인다. Riemann 적분의 Lebesgue 판정법(Lebesgue criterion)에 따르면 불연속점의 집합이 길이 $0$ 이면 여전히 적분 가능하다. 그래서 붙일 점의 집합은 길이가 양수여야 하고, 그러면서도 복사본을 붙일 빈 구간이 그 집합 가까이에 얼마든지 있어야 한다.

[Cantor 집합](cantor-set.md)처럼 가운데를 빼되 빼는 길이를 줄인다. $\lbrack 0,1\rbrack$ 에서 가운데 길이 $1/4$ 을 빼고, 남은 두 조각에서 각각 가운데 길이 $1/16$ 을 빼고, $n$ 째 단계에서는 남은 $2^{n-1}$ 조각에서 각각 가운데 길이 $1/4^n$ 을 뺀다. 뺀 길이는 다음과 같다.

$$
\frac14+\frac{2}{16}+\frac{4}{64}+\cdots=\frac{1/4}{1-1/2}=\frac12
$$

남은 집합의 길이는 $1/2$ 이다. 남은 조각의 길이는 단계마다 절반 아래로 줄어드므로 남은 집합은 구간을 하나도 포함하지 않는다.

# 정의

직관 절에서 빼고 남은 집합을 **Smith–Volterra–Cantor 집합(Smith–Volterra–Cantor set)** 이라 하고 $S$ 로 적는다. $S$ 는 닫힌 집합이고 Lebesgue [측도](measure.md)가 $1/2$ 이며 구간을 포함하지 않는다[^1].

$g(t)=t^2\sin(1/t)$, $g(0)=0$ 으로 둔다. 뺀 열린 구간 $(a,b)$ 하나마다, $0\lt t\le (b-a)/2$ 에서 $g'(t)=0$ 인 가장 큰 $t$ 를 $c$ 로 잡는다. 그 구간 위의 함수 $V$ 를 다음과 같이 정한다.

$$
V(x)=\begin{cases}g(x-a) & a\lt x\le a+c\cr g(c) & a+c\le x\le b-c\cr g(b-x) & b-c\le x\lt b\end{cases}
$$

$S$ 위에서는 $V(x)=0$ 으로 둔다. 이 $V$ 가 **Volterra 함수** 다[^2].

구간 $(a,b)$ 위의 $V$ 는 왼쪽 끝 $a$ 에서 $g$ 의 복사본으로 출발하고, 기울기가 $0$ 인 점 $a+c$ 에서 평평하게 이어진 뒤, 오른쪽 끝 $b$ 에서 $g$ 를 뒤집은 복사본으로 닫힌다. 첫 단계에서 뺀 구간 $(3/8,5/8)$ 에서는 $3/8$ 과 $5/8$ 에서 $g$ 의 진동이 한 번씩 나타난다.

# 성질

## 모든 점에서의 미분 가능성

$V$ 는 $\lbrack 0,1\rbrack$ 의 모든 점에서 미분 가능하고 $\vert V'\vert\le 3$ 이다.

증명의 요지. 뺀 구간 안에서는 $g$ 를 옮긴 것이고 이어 붙인 점 $a+c$, $b-c$ 에서 양쪽 기울기가 모두 $0$ 이다. $x\in S$ 에서는 $V(x)=0$ 이고, 가까운 점 $y$ 가 뺀 구간 $(a,b)$ 에 있으면 $\vert V(y)\vert$ 는 $y$ 와 가까운 끝점 사이 거리의 제곱 이하다. $\vert g(t)\vert\le t^2$ 이기 때문이고, 평평한 부분의 값 $g(c)$ 도 $c^2$ 이하인데 그 부분의 점은 끝점에서 $c$ 이상 떨어져 있다. 끝점은 $x$ 와 $y$ 사이에 있으므로 그 거리는 $\vert y-x\vert$ 이하다. 따라서 $\vert V(y)-V(x)\vert\le\vert y-x\vert^2$ 이고 $V'(x)=0$ 이다. 기울기의 상한은 다음 식에서 나온다.

$$
\begin{aligned}
\vert g'(t)\vert&\le 2t\vert\sin(1/t)\vert+\vert\cos(1/t)\vert\cr
&\le 2t+1
\end{aligned}
$$

쓰는 $t$ 가 $1$ 이하라서 이 값은 $3$ 이하다.

## 도함수의 불연속점

$V'$ 은 $S$ 의 모든 점에서 불연속이다.

증명의 요지. 뺀 구간의 끝점 $a$ 바로 오른쪽에서 $V'(x)=g'(x-a)$ 다. 자연수 $k$ 에 대해 $t=1/(2\pi k)$ 이면 $\sin(1/t)=0$, $\cos(1/t)=1$ 이므로 $g'(t)=-1$ 이고, $k$ 를 키우면 이런 $t$ 가 $0$ 에 얼마든지 가까워진다. 그래서 $a$ 에 얼마든지 가까운 오른쪽 점에서 $V'=-1$ 이다. $S$ 는 구간을 포함하지 않으므로 $S$ 의 어느 점 $x$ 근처에도 뺀 구간의 끝점이 있다. 그래서 $x$ 에 얼마든지 가까운 곳에 $V'=-1$ 인 점이 있고, $V'(x)=0$ 이므로 $V'$ 은 $x$ 에서 연속이 아니다.

## Riemann 적분 불가능성

$V'$ 은 $\lbrack 0,1\rbrack$ 에서 유계이지만 Riemann 적분 가능하지 않다. 불연속점의 집합이 측도 $1/2$ 인 $S$ 를 포함하므로 Riemann 적분의 Lebesgue 판정법에 걸린다.

그러므로 미적분학의 기본 정리의 제2 형태에서 $f$ 가 적분 가능하다는 가정은 빼지 못한다. $G=V$ 는 모든 점에서 미분 가능하지만 $\int_0^1 V'$ 이 Riemann 적분으로는 정의되지 않는다.

## Lebesgue 적분으로 본 도함수

$V'$ 은 차분몫의 극한이므로 가측이고 유계이므로 Lebesgue 적분 가능하다. $\vert V'\vert\le 3$ 이면 [평균값 정리](mean-value-theorem.md)에 따라 $V$ 가 Lipschitz 연속이고, [유계변동 함수](bounded-variation.md)의 절대연속 함수에 대한 기본 정리에서 다음이 나온다.

$$
\int_0^x V'(t)\thinspace dt=V(x)
$$

적분은 Lebesgue 적분이다. 같은 등식이 Riemann 적분으로는 의미가 없다.

# 활용

- 미적분학의 기본 정리의 가정. 제2 형태에 적분 가능성 가정이 들어가야 하는 이유의 표준 예다. Lebesgue 적분으로 옮기면 유계인 도함수는 언제나 적분되어 원래 함수로 돌아온다.
- 도함수가 될 수 있는 함수. $V'$ 은 Darboux 성질(Darboux property)을 만족하는 도함수이면서 불연속점의 집합이 측도 양수다. 도함수의 불연속점 집합은 제1 범주 집합(meagre set)이어야 하지만 측도는 양수일 수 있다.
- 측도와 범주의 어긋남. $S$ 는 구간을 포함하지 않는 닫힌 집합이라 위상적으로는 작지만 측도는 $1/2$ 이다. [측도-범주 분해](measure-category-decomposition.md)가 다루는 두 작음의 차이를 보이는 예다.

[^1]: H. J. S. Smith, "On the integration of discontinuous functions", Proceedings of the London Mathematical Society 6 (1875), 140–153.
[^2]: V. Volterra, "Sui principii del calcolo integrale", Giornale di Matematiche 19 (1881), 333–372.

# 연관 문서

## 선수지식

- [미적분학의 기본 정리](fundamental-calculus.md)
- [Cantor 집합](cantor-set.md)

## 더 알아보기

- [Henstock–Kurzweil 적분](henstock-kurzweil-integral.md)

#analysis #measure_theory
