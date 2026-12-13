# Skorokhod 문제

# 개요

**Skorokhod 문제(Skorokhod problem)** 는 주어진 경로에 벽에 닿을 때만 미는 힘을 더해 경로를 벽 한쪽에 가두는 문제다. 창구의 대기 손님 수는 들어온 수에서 나간 수를 뺀 값을 따라 움직이지만 $0$ 아래로 내려가지 않는다. 들어오고 나간 수의 차이만 알 때 대기 손님 수를 어떻게 계산하는가가 물음이다. Skorokhod 문제는 그 답을 경로의 최솟값으로 적는 공식을 주고, 경로가 [Brown 운동](brownian-motion.md)이면 그 답이 반사 Brown 운동이다.

# 직관

들어온 수에서 나간 수를 뺀 누적 차이가 시각마다 $x=0,2,-1,0,-3,1$ 이라 하자. 대기 손님 수 $z$ 는 차이의 증가분을 따라 움직이되, $0$ 아래로 내려갈 차례에는 $0$ 에 멈춘다. [Lindley 방정식](lindley-equation.md)과 같은 점화식으로 $z=0,2,0,1,0,4$ 이다.

$z-x$ 를 계산하면 $0,0,1,1,3,3$ 이다. 이 값은 지금까지 $-x$ 가 가장 컸던 값과 $0$ 가운데 큰 쪽이다. $z$ 가 $0$ 에 멈춘 시각, 곧 창구가 비어 손님이 없는데도 나가는 몫이 있던 시각에만 $z-x$ 가 늘었다. 그래서 대기 손님 수는 다음과 같다.

$$
z(t)=x(t)+\max\Bigl(0,\thinspace\max_{s\le t}\bigl(-x(s)\bigr)\Bigr)
$$

더한 항 $z-x$ 는 벽에 닿을 때만 늘어나는 가장 작은 밀어 올림이다. 이 항을 찾는 문제가 Skorokhod 문제다.

# 정의

## 1차원 Skorokhod 문제

$x$ 가 $\lbrack 0,\infty)$ 위의 연속함수이고 $x(0)\ge 0$ 이라 하자. 다음을 만족하는 연속함수의 쌍 $(z,\ell)$ 을 구하는 문제를 **Skorokhod 문제** 라 한다.

- $z=x+\ell$ 이고 $z\ge 0$ 이다.
- $\ell(0)=0$ 이고 $\ell$ 은 감소하지 않는다.
- $\ell$ 은 $z=0$ 인 시각에만 늘어난다. 곧 $z(s)\gt 0$ 인 시각들에서 $\ell$ 이 늘어난 양의 합이 $0$ 이다.

셋째 조건을 적분으로 쓰면 다음과 같다.

$$
\int_0^\infty\mathbf 1_{\lbrace z(s)\gt 0\rbrace}\thinspace d\ell(s)=0
$$

$\ell$ 을 **조절자(regulator)** 라 하고, $x$ 에 $z$ 를 대응시키는 사상 $\Gamma$ 를 **Skorokhod 사상(Skorokhod map)** 이라 한다. 직관 절의 계산은 꺾은선 $x$ 에 대한 답이다.

## 반사 Brown 운동

$x$ 에 Brown 운동의 경로 $B$ 를 넣은 $Z=\Gamma(B)$ 를 $0$ 에서 반사된 **반사 Brown 운동(reflected Brownian motion)** 이라 한다. 표류 $-\mu$ 와 분산 $\sigma^2$ 을 갖는 경로 $\sigma B_t-\mu t$ 를 넣으면 표류가 있는 반사 Brown 운동이다.

# 성질

## 존재와 유일성

1차원 Skorokhod 문제의 해는 하나뿐이고, 조절자는 다음과 같다.

$$
\ell(t)=\max\Bigl(0,\thinspace\max_{s\le t}\bigl(-x(s)\bigr)\Bigr)
$$

이 $\ell$ 이 세 조건을 만족하는 것은 직관 절의 관찰과 같다. $z=x+\ell\ge x+(-x)=0$ 이고, $\ell$ 은 $-x$ 가 새 최댓값을 찍을 때만 늘며 그때 $z=0$ 이다.

유일성. $(z,\ell)$ 과 $(z^\prime,\ell^\prime)$ 이 두 해라 하자. $z-z^\prime=\ell-\ell^\prime$ 은 $x$ 가 지워져 유계변동이므로 보통의 연쇄법칙으로 제곱을 미분할 수 있고, 시각 $0$ 에서 값이 $0$ 이다.

$$
\begin{aligned}
(z-z^\prime)^2(t)
&=2\int_0^t(z-z^\prime)\thinspace d(\ell-\ell^\prime)\cr
&=2\int_0^t(z-z^\prime)\thinspace d\ell\cr
&\quad+2\int_0^t(z^\prime-z)\thinspace d\ell^\prime
\end{aligned}
$$

$\ell$ 이 늘어날 때 $z=0$ 이므로 첫 적분의 피적분함수는 $-z^\prime\le 0$ 이고, 같은 까닭으로 둘째도 $-z\le0$ 이다. 오른쪽이 $0$ 이하이고 왼쪽은 제곱이라 $0$ 이상이므로 둘 다 $0$ 이다.

## Lipschitz 연속성

두 경로 $x,y$ 에 대해 다음이 성립한다.

$$
\sup_t\vert\Gamma x(t)-\Gamma y(t)\vert\le 2\sup_t\vert x(t)-y(t)\vert
$$

$-x$ 와 $-y$ 가 어느 시각에서도 $\delta=\sup\vert x-y\vert$ 이하로 차이 나면, 지금까지의 최댓값도 $\delta$ 이하로 차이 나고 $0$ 과 비교해도 마찬가지다. 그래서 두 조절자의 차가 $\delta$ 이하다. $z$ 는 경로와 조절자의 합이므로 차가 $\delta+\delta=2\delta$ 이하다. 그래서 경로가 고르게 수렴하면 Skorokhod 사상을 씌운 경로도 고르게 수렴한다.

## 국소 시간과의 관계

[국소 시간](local-time.md) 문서의 Tanaka 공식은 $\vert B\vert=\beta+L^0$ 이고, $L^0$ 은 $\vert B\vert=0$ 일 때만 늘어난다. 그래서 $(\vert B\vert,L^0)$ 은 Brown 운동 $\beta$ 에 대한 Skorokhod 문제의 해이고, 반사 Brown 운동 $\Gamma(\beta)$ 는 $\vert B\vert$ 와 같은 분포를 갖는다. 국소 시간 문서의 Skorokhod 반사 보조정리가 이 문제의 1차원 해다.

## 정상분포

$\mu\gt 0$ 이면 $\Gamma(\sigma B_t-\mu t)$ 는 $t\to\infty$ 에서 비율 $2\mu/\sigma^2$ 인 지수분포로 분포수렴한다. 시간을 거꾸로 읽으면 $Z_t$ 는 $\max_{s\le t}(\sigma B_s-\mu s)$ 와 분포가 같고, 표류가 음인 Brown 운동의 전체 최댓값이 이 지수분포를 따른다. 평균은 $\sigma^2/(2\mu)$ 이므로, 예를 들어 $\sigma=1$ 에서 $\mu$ 를 $1$ 에서 $0.1$ 로 줄이면 평균 대기량이 $0.5$ 에서 $5$ 로 열 배 늘어난다.

## 여러 차원

$d$ 차원에서는 양의 상한 $\lbrace z\ge 0\rbrace$ 과 $d\times d$ 행렬 $R$ 을 두고 $z=x+R\ell$ 을 요구한다. $\ell$ 의 $i$ 번째 성분은 $z_i=0$ 일 때만 늘어나고, $R$ 의 $i$ 번째 열이 벽 $z_i=0$ 에서 미는 방향이다. $R=I-Q$ 이고 $Q$ 가 음이 아닌 성분을 갖고 스펙트럼 반지름이 $1$ 보다 작으면 해가 하나뿐이고 Skorokhod 사상이 Lipschitz 연속이다. Harrison 과 Reiman 이 증명했다[^1].

# 활용

- 대기행렬의 과부하 극한. 도착률과 서비스율이 거의 같은 [대기행렬](queues.md)에서 대기 손님 수를 $\sqrt n$ 으로 나누고 시간을 $n$ 배로 늘리면, 누적 차이가 Brown 운동으로 가고 Lipschitz 연속성 때문에 대기 손님 수는 그 Skorokhod 사상, 곧 반사 Brown 운동으로 간다. 정상분포 절의 지수분포가 과부하에서 대기 시간 분포를 근사한다.
- 대기행렬망. 여러 창구가 손님을 주고받는 망에서는 $Q$ 가 창구 사이로 손님이 옮겨 갈 확률의 행렬이고, 과부하 극한이 여러 차원 Skorokhod 문제의 반사 Brown 운동이다[^1].
- 반사 [확률미분방정식](stochastic-differential-equations.md). 영역 안에 갇힌 확률미분방정식의 해를 다음처럼 적는다. $n$ 은 경계의 안쪽 법선이고 $\ell$ 은 경계에 닿을 때만 늘어난다.

$$
dX=b\thinspace dt+\sigma\thinspace dB+n\thinspace d\ell
$$

앞 두 항은 보통의 확률미분방정식이고, 마지막 항이 1차원 조절자처럼 경계에서만 안쪽으로 민다. 볼록 영역에서는 Tanaka 가, 매끄러운 영역에서는 Lions 와 Sznitman 이 해의 존재와 유일성을 증명했다[^2].

[^1]: J. M. Harrison, M. I. Reiman, "Reflected Brownian motion on an orthant", Annals of Probability 9 (1981), 302–308.
[^2]: P.-L. Lions, A.-S. Sznitman, "Stochastic differential equations with reflecting boundary conditions", Communications on Pure and Applied Mathematics 37 (1984), 511–537.

# 연관 문서

## 선수지식

- [국소 시간](local-time.md)
- [Lindley 방정식](lindley-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
