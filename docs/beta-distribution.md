# 베타분포

# 개요

**베타분포(beta distribution)** 는 $0$ 과 $1$ 사이의 값을 갖는 분포로, 모르는 비율이나 확률이 어디쯤인지를 나타낸다. 동전을 $10$ 번 던져 앞면이 $7$ 번 나왔을 때 이 동전의 앞면 확률 $p$ 가 $0.7$ 근처라는 것은 알지만, $0.5$ 일 가능성이 얼마나 남는지도 알고 싶다. 베타분포는 $p$ 에 대한 이런 판단을 밀도 하나로 적고, 앞면과 뒷면의 횟수를 두 모수에 더해 갱신한다.

# 직관

던지기 전에는 $p$ 에 대해 아는 것이 없다고 보고 $p$ 가 $\lbrack 0,1\rbrack$ 의 [균등분포](uniform-distribution.md)를 따른다고 둔다. $p$ 가 주어지면 앞면 $7$ 번, 뒷면 $3$ 번이 특정 순서로 나올 확률은 $p^7(1-p)^3$ 이다.

[Bayes 정리](bayes.md)로 관측 뒤의 밀도는 처음 밀도에 관측 확률을 곱하고 관측의 전체 확률로 나눈 것이다. 나누는 값은 $p$ 와 무관하므로, 관측 뒤의 밀도는 처음 밀도 $1$ 에 $p^7(1-p)^3$ 을 곱한 것에 비례한다.

로그를 취해 미분하면 $7/p-3/(1-p)$ 이고, 이것이 $0$ 인 곳은 $7(1-p)=3p$ 에서 $p=0.7$ 이다. 그래서 이 함수는 $p=0.7$ 에서 가장 크다. $p=0.5$ 에서의 값과 최댓값의 비는 다음과 같다.

$$
\frac{0.5^{10}}{0.7^7\cdot 0.3^3}\approx\frac{0.000977}{0.00222}\approx 0.44
$$

관측 뒤에도 $p=0.5$ 는 가장 그럴듯한 값의 절반 가까운 밀도를 가진다. 적분해서 $1$ 이 되도록 상수를 맞춘 것이 모수 $(8,4)$ 인 베타분포이고, 평균은 $8/12=2/3$ 이다.

# 정의

$a\gt 0$, $b\gt 0$ 일 때 $(0,1)$ 에서 [확률밀도](probability-density.md)가 다음과 같은 분포를 모수 $a$, $b$ 인 **베타분포** 라 하고 $\mathrm{Beta}(a,b)$ 로 쓴다.[^1]

$$
\begin{aligned}
f(p)
&=\frac{p^{a-1}(1-p)^{b-1}}{\mathrm B(a,b)}\cr
\mathrm B(a,b)
&=\int_0^1t^{a-1}(1-t)^{b-1}\thinspace dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}
\end{aligned}
$$

$\mathrm B$ 를 **베타 함수(beta function)** 라 한다. 분모는 밀도의 적분이 $1$ 이 되도록 맞춘 상수이고, 감마 함수로 쓴 마지막 등식은 [감마분포](gamma-distribution.md)의 합 절에서 나온다. $a=b=1$ 이면 $f(p)=1$ 이므로 균등분포다. 직관 절의 사후분포는 $a=8$, $b=4$ 인 경우이고, $\Gamma(k)=(k-1)!$ 로 $\mathrm B(8,4)=7!\cdot 3!/11!=1/1320$ 이므로 밀도는 $f(p)=1320\thinspace p^7(1-p)^3$ 이다.

# 성질

## 평균과 분산

$P\sim\mathrm{Beta}(a,b)$ 이면 다음이 성립한다.

$$
\mathbb E\lbrack P\rbrack=\frac{a}{a+b},\qquad \mathrm{Var}(P)=\frac{ab}{(a+b)^2(a+b+1)}
$$

밀도에 $p^r$ 을 곱하면 첫 모수가 $a+r$ 인 베타 밀도의 꼴이 되므로 $\mathbb E\lbrack P^r\rbrack=\mathrm B(a+r,b)/\mathrm B(a,b)$ 다. 여기에 [감마 함수](gamma-function.md)의 식과 $\Gamma(x+1)=x\Gamma(x)$ 를 쓴다.

$$
\begin{aligned}
\mathbb E\lbrack P\rbrack
&=\frac{\Gamma(a+1)\Gamma(a+b)}{\Gamma(a)\Gamma(a+b+1)}=\frac{a}{a+b}\cr
\mathbb E\lbrack P^2\rbrack
&=\frac{a(a+1)}{(a+b)(a+b+1)}
\end{aligned}
$$

분산은 $\mathbb E\lbrack P^2\rbrack$ 에서 평균의 제곱을 빼고 통분한 것이다.

$$
\begin{aligned}
\mathrm{Var}(P)
&=\frac{a(a+1)(a+b)-a^2(a+b+1)}{(a+b)^2(a+b+1)}\cr
&=\frac{ab}{(a+b)^2(a+b+1)}
\end{aligned}
$$

직관 절의 $\mathrm{Beta}(8,4)$ 는 평균이 $2/3$, 분산이 $32/(144\cdot 13)=2/117$, 표준편차가 약 $0.13$ 이다. 평균 $2/3$ 은 관측 비율 $0.7$ 보다 $1/2$ 쪽으로 조금 당겨져 있다. 균등 사전분포가 앞면과 뒷면을 한 번씩 본 것처럼 작용하기 때문이다.

## 이항 관측의 켤레성

사전분포가 $\mathrm{Beta}(a,b)$ 이고 $p$ 가 주어졌을 때 성공 횟수 $S$ 가 [이항분포](binomial-distribution.md) $\mathrm{B}(n,p)$ 를 따르면, $S=s$ 를 관측한 뒤의 사후분포는 $\mathrm{Beta}(a+s,\thinspace b+n-s)$ 다.

사후밀도는 $p^{a-1}(1-p)^{b-1}\cdot p^s(1-p)^{n-s}$ 에 비례하고, 이것은 모수가 $a+s$, $b+n-s$ 인 베타분포의 밀도 꼴이다.

직관 절은 $a=b=1$, $n=10$, $s=7$ 인 경우이고 사후분포는 $\mathrm{Beta}(8,4)$ 다. 사후분포가 사전분포와 같은 족에 남으므로 이런 사전분포를 켤레 사전분포(conjugate prior)라 한다.

## 감마분포의 비

$X\sim\Gamma(a,\lambda)$ 와 $Y\sim\Gamma(b,\lambda)$ 가 독립이면 $X/(X+Y)\sim\mathrm{Beta}(a,b)$ 이고 $X+Y$ 와 독립이다. 결합밀도를 $u=x/(x+y)$, $v=x+y$ 로 변수변환하면 $u$ 의 인수와 $v$ 의 인수로 갈라진다. 계산은 [감마분포](gamma-distribution.md)의 비와 베타분포 절에 있다. 그래서 베타분포의 표본은 [감마분포](gamma-distribution.md)의 표본 둘로 만든다.

## 균등분포의 순서통계량

$U_1,\dots,U_n$ 이 독립이고 모두 $\lbrack 0,1\rbrack$ 의 균등분포를 따르면 $k$ 번째로 작은 값은 $\mathrm{Beta}(k,\thinspace n-k+1)$ 을 따른다.

$k$ 번째 값이 $p$ 근처의 길이 $dp$ 구간에 있으려면, $n$ 개 가운데 $k-1$ 개가 $p$ 아래, 하나가 그 구간, $n-k$ 개가 $p$ 위에 있어야 한다. 세 무리로 나누는 방법의 수를 곱하면 [순서통계량](order-statistics.md)의 밀도가 나온다.

$$
f_{(k)}(p)=\frac{n!}{(k-1)!\thinspace(n-k)!}\thinspace p^{k-1}(1-p)^{n-k}
$$

$\Gamma(m)=(m-1)!$ 를 쓰면 앞의 상수가 $1/\mathrm B(k,n-k+1)$ 이다. 예를 들어 균등분포 셋의 중앙값은 $\mathrm{Beta}(2,2)$ 이고 밀도가 $6p(1-p)$ 다.

# 활용

- [Laplace 계승 규칙](rule-of-succession.md)은 균등 사전분포 $\mathrm{Beta}(1,1)$ 에서 $n$ 번 가운데 $s$ 번 성공한 뒤의 사후 평균 $(s+1)/(n+2)$ 이다. 사후분포 $\mathrm{Beta}(s+1,\thinspace n-s+1)$ 에 평균 공식을 쓴 값이다.
- [Dirichlet 분포](dirichlet-distribution.md)는 확률 벡터 위의 분포이고, 성분이 둘이면 베타분포다.
- [Bayes 추론](bayesian-inference.md)에서 성공 확률에 대한 사전분포로 베타분포를 쓰면 사후분포를 적분 없이 모수의 덧셈으로 구한다.

[^1]: G. Casella, R. L. Berger, *Statistical Inference*, 2nd ed., Duxbury (2002), §3.3. 베타분포의 밀도, 적률, 감마 함수와의 관계.

# 연관 문서

## 선수지식

- [감마분포](gamma-distribution.md)

## 더 알아보기

- [순서통계량](order-statistics.md)
- [Pólya 항아리](polya-urn.md)
- [Indian 뷔페 과정](indian-buffet-process.md)

#probability #statistics
