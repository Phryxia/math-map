# Markov 형제 부등식

# 개요

**Markov 형제 부등식(Markov brothers' inequality)** 은 구간에서 값의 크기가 $M$ 이하인 $n$ 차 이하 다항식의 도함수가 그 구간에서 얼마나 커질 수 있는지를 $M$ 과 $n$ 으로 막는 부등식이다. 구간 $\lbrack -1,1\rbrack$ 에서 $\lvert P\rvert\le 1$ 인 이차식은 기울기가 얼마까지 될 수 있는지 물으면, $x^2$ 는 끝점에서 기울기가 $2$ 이지만 $2x^2-1$ 은 $4$ 다. 이 부등식은 기울기가 $n^2=4$ 를 넘을 수 없다고 답하고, 그래서 다항식이 짧은 거리에서 크게 변하려면 차수가 커야 한다는 하한을 준다.

# 직관

$\lbrack -1,1\rbrack$ 에서 값이 $-1$ 과 $1$ 사이에 머무는 다항식을 생각한다. 일차식 $P(x)=x$ 는 기울기가 $1$ 이고, $\lvert P\rvert\le 1$ 을 지키는 일차식은 기울기가 $1$ 보다 클 수 없다.

차수가 올라가면 다항식은 구간 안에서 여러 번 오르내릴 수 있다. [Chebyshev 다항식](chebyshev-polynomials.md) $T_n(x)=\cos(n\arccos x)$ 는 $\lvert T_n\rvert\le 1$ 을 지키면서 $\lbrack -1,1\rbrack$ 에서 $n$ 번 오르내린다. 가운데에서는 $x=\cos\theta$ 가 $\theta$ 에 대해 기울기 $1$ 쯤으로 움직이므로 $T_n$ 의 기울기가 $n$ 쯤이다. 끝점 근처에서는 $x=\cos\theta$ 가 $\theta$ 에 대해 거의 멈추므로, 작은 $x$ 의 변화 안에 $\cos n\theta$ 의 큰 변화가 몰린다.

$x=\cos\theta$ 로 두고 미분하면 다음이다.

$$
T_n'(\cos\theta)=\frac{n\sin n\theta}{\sin\theta}
$$

$\theta\to 0$ 이면 $\sin n\theta/\sin\theta\to n$ 이라 끝점에서 기울기가 $n^2$ 이다. $T_2(x)=2x^2-1$ 이면 $T_2'(1)=4$ 다. Markov 형제 부등식은 이 $n^2$ 이 최대라는 진술이다.

# 정의

$P$ 를 차수가 $n$ 이하인 실계수 다항식이라 하고 $M=\max_{a\le x\le b}\lvert P(x)\rvert$ 로 둔다. 그러면 $\lbrack a,b\rbrack$ 의 모든 $x$ 에서 다음이 성립한다[^1].

$$
\lvert P'(x)\rvert\le\frac{2n^2}{b-a}M
$$

이것을 Markov 형제 부등식의 일차 도함수 꼴이라 하고, 확률의 [Markov 부등식](markov-inequality.md)과는 다른 것이다. $a=-1$, $b=1$ 이면 $\lvert P'(x)\rvert\le n^2M$ 이다. 구간 $\lbrack -1,1\rbrack$ 을 길이 $b-a$ 인 구간으로 일차 변환하면 $x$ 의 눈금이 $(b-a)/2$ 배가 되어 도함수가 $2/(b-a)$ 배가 되므로, 일반 구간의 꼴은 $\lbrack -1,1\rbrack$ 의 꼴에서 나온다.

예. $P(x)=x^2$, $\lbrack a,b\rbrack=\lbrack -1,1\rbrack$ 이면 $n=2$, $M=1$ 이고 $\lvert P'(x)\rvert=2\lvert x\rvert\le 2\le 4$ 다. $P=T_2=2x^2-1$ 이면 $M=1$ 이고 $P'(1)=4=n^2M$ 이어서 등호가 성립한다. 같은 $x^2$ 를 $\lbrack 0,1\rbrack$ 에서 보면 $M=1$ 이고 우변이 $8$ 인데, 실제 최대 기울기는 $2$ 다.

$k$ 번째 도함수에 대해서는 다음이 성립하고, 이것을 V. A. Markov 의 부등식이라 한다[^1].

$$
\lvert P^{(k)}(x)\rvert\le\frac{2^k}{(b-a)^k}\cdot\frac{n^2(n^2-1^2)\cdots(n^2-(k-1)^2)}{(2k-1)!!}M
$$

$k=1$ 이면 앞의 부등식이다. $\lbrack -1,1\rbrack$ 에서 $T_2''=4$ 이고 우변은 $n=2$, $k=2$ 로 $4\cdot 3/3=4$ 라 등호다.

# 성질

## 등호와 끝점

두 부등식 모두 $\lbrack -1,1\rbrack$ 에서 Chebyshev 다항식 $T_n$ 의 끝점 $x=\pm 1$ 에서 등호가 된다[^2]. 그래서 상수 $n^2$ 과 V. A. Markov 의 상수는 더 줄일 수 없다.

직관 절의 식에서 $\lvert\sin n\theta\rvert\le n\lvert\sin\theta\rvert$ 이므로 $T_n$ 자신은 구간 전체에서 $\lvert T_n'\rvert\le n^2$ 이다. 가운데 점 $x=0$, 곧 $\theta=\pi/2$ 에서는 $\lvert T_n'(0)\rvert=n\lvert\sin(n\pi/2)\rvert\le n$ 이어서, 큰 기울기가 끝점 근처에만 생긴다. 구간 안쪽의 기울기는 [삼각다항식의 Bernstein 부등식](bernstein-trigonometric-inequality.md)에서 나오는 상한 $n\Vert p\Vert/\sqrt{1-x^2}$ 로 더 작게 막힌다.

## 명칭

일차 도함수의 경우는 A. A. Markov 가, 고차 도함수의 경우는 그 동생 V. A. Markov 가 1890 년대에 증명했다[^2].

# 활용

## 근사 차수의 하한

구간 $\lbrack 0,N\rbrack$ 의 정수점에서 값이 작은 다항식이 이웃한 두 정수점 사이에서 크게 변하면 차수가 커야 한다. 계산 복잡도의 다항식 방법(polynomial method)이 이 사실로 하한을 얻는다[^2].

차수 $d$ 인 실다항식 $p$ 가 정수 $i=0,1,\dots,N$ 에서 $\lvert p(i)\rvert\le 4/3$ 이고 $p(1)-p(0)\ge 1/3$ 이라 하자. $c=\max_{0\le x\le N}\lvert p(x)\rvert$ 로 두면, 구간의 점마다 거리 $1/2$ 안에 정수점이 있으므로 Markov 형제 부등식에서 다음이 나온다.

$$
c\le\frac43+\frac12\cdot\frac{2d^2}{N}c=\frac43+\frac{d^2}{N}c
$$

$d^2\le N/2$ 이면 이 식에서 $c\le 8/3$ 이다. 평균값 정리로 $p'(\xi)\ge 1/3$ 인 $\xi$ 가 $\lbrack 0,1\rbrack$ 에 있고, 부등식을 다시 쓰면 다음이 나온다.

$$
\frac13\le\frac{2d^2}{N}c\le\frac{16d^2}{3N}
$$

그래서 $d\ge\sqrt N/4$ 다. $d^2\gt N/2$ 이면 그 자체로 $d\ge\sqrt N/4$ 이므로, 어느 경우든 $d\ge\sqrt N/4$ 다.

$N$ 비트의 논리합을 오차 $1/3$ 로 근사하는 다항식을 같은 무게의 입력끼리 평균하면, 무게 $k$ 의 한 변수 다항식 $p(k)$ 가 되고 차수는 늘지 않는다. $p(0)\le 1/3$, $p(1)\ge 2/3$ 이고 모든 정수 $k$ 에서 $\lvert p(k)\rvert\le 4/3$ 이므로 위의 조건을 만족한다. [양자 질의 복잡도](quantum-query-complexity.md)의 논리합 근사 차수가 $\sqrt N$ 꼴 이상인 것이 이 계산에서 나온다.

[^1]: Encyclopedia of Mathematics, "Markov inequality", https://encyclopediaofmath.org/wiki/Markov_inequality
[^2]: Wikipedia, "Markov brothers' inequality", https://en.wikipedia.org/wiki/Markov_brothers%27_inequality

# 연관 문서

## 선수지식

- [Chebyshev 다항식](chebyshev-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #complexity #algorithms
