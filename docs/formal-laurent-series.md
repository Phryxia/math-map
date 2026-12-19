# 형식적 Laurent 급수

# 개요

**형식적 Laurent 급수(formal Laurent series)** 는 $t^{-2}+t^{-1}+1+t+t^2+\cdots$ 처럼 음의 지수 항은 유한 개, 양의 지수 항은 무한 개까지 허용한 급수를 수렴과 상관없이 계수의 나열로 다루는 대상이다. 멱급수 $1+t+t^2+\cdots$ 은 $1-t$ 의 역원이지만, $t$ 에 멱급수를 곱하면 상수항이 늘 $0$ 이라서 $t$ 의 역원은 멱급수 안에 없다.

음의 지수 항을 유한 개 허용하면 $t$ 의 역원 $t^{-1}$ 이 생기고, $0$ 이 아닌 모든 급수가 역원을 갖는다. 그래서 멱급수로는 나눌 수 없던 식을 나누어 계수를 차례로 계산할 수 있다.

# 직관

$1-t$ 의 역원을 멱급수로 구한다. 다음 식의 계수를 차수별로 맞춘다.

$$
(1-t)(b_0+b_1t+b_2t^2+\cdots)=1
$$

상수항에서 $b_0=1$ 이고, $t^n$ 의 계수에서 $b_n-b_{n-1}=0$ 이다. 그래서 모든 $b_n$ 이 $1$ 이고 역원은 $1+t+t^2+\cdots$ 이다. 각 계수가 앞의 계수들로 유한 번의 계산 만에 정해지므로 수렴을 따질 필요가 없다.

같은 방법으로 $t-t^2$ 의 역원을 구하면 막힌다. $(t-t^2)(b_0+b_1t+\cdots)$ 의 상수항은 $0$ 이어서 $1$ 과 같아질 수 없다. 막힌 이유는 $t-t^2$ 가 $t$ 로 한 번 나뉜다는 것뿐이다. $t-t^2=t(1-t)$ 이고 $1-t$ 의 역원은 이미 구했으니, $t$ 의 역원 $t^{-1}$ 하나만 더하면 다음 식이 나온다.

$$
\frac{1}{t-t^2}=t^{-1}(1+t+t^2+\cdots)=t^{-1}+1+t+t^2+\cdots
$$

$0$ 이 아닌 급수는 가장 낮은 차수 $n$ 의 항을 꺼내면 $t^n$ 과 상수항이 $0$ 이 아닌 급수의 곱이다. 앞의 것은 $t^{-n}$ 으로, 뒤의 것은 $1-t$ 처럼 계수를 차례로 맞추어 역원을 얻는다. 음의 지수 항을 유한 개 허용한 급수를 형식적 Laurent 급수라 하고, 이 급수들 안에서는 $0$ 이 아닌 것으로 언제나 나눌 수 있다.

# 정의

## 형식적 멱급수환

$k$ 가 [체](fields.md)일 때 $k$ 위의 **형식적 멱급수(formal power series)** 는 계수열 $a_0,a_1,a_2,\dots\in k$ 를 $a_0+a_1t+a_2t^2+\cdots$ 로 적은 것이다. 덧셈은 계수별로 하고, 두 멱급수의 계수가 $a_i$ 와 $b_j$ 이면 곱의 $t^n$ 계수 $c_n$ 을 다음 식으로 정한다.

$$
c_n=\sum a_ib_j
$$

합은 $i+j=n$ 인 음이 아닌 정수의 짝 $(i,j)$ 에 걸치므로 $n+1$ 개 항의 합이다. 이 환을 $k\lbrack\lbrack t\rbrack\rbrack$ 로 쓴다. 직관 절의 $1+t+t^2+\cdots$ 은 계수가 모두 $1$ 인 원소다.

## 형식적 Laurent 급수체

$k$ 위의 형식적 Laurent 급수는 정수 $n$ 을 첨자로 하는 계수열 $a_n\in k$ 가운데, 어떤 정수 $N$ 에 대해 $n\lt N$ 인 계수가 모두 $0$ 인 것이다. 이것을 $a_Nt^N+a_{N+1}t^{N+1}+\cdots$ 으로 적는다. 덧셈은 계수별로, 곱셈은 멱급수와 같은 식으로 정한다.

두 급수가 각각 $t^N$, $t^M$ 부터 시작하면 $i\ge N$, $j\ge M$, $i+j=n$ 인 짝은 $n-N-M+1$ 개이므로 각 계수가 유한합이다. 이 환을 $k((t))$ 로 쓴다. 직관 절의 $1/(t-t^2)=t^{-1}+1+t+\cdots$ 은 $N=-1$ 이고 계수가 모두 $1$ 인 원소다.

[Laurent 다항식](laurent-polynomials.md)의 환 $k\lbrack t,t^{-1}\rbrack$ 은 $0$ 이 아닌 계수가 유한 개인 원소들이고, $k\lbrack\lbrack t\rbrack\rbrack$ 는 $N=0$ 으로 잡을 수 있는 원소들이다.

## 차수

$0$ 이 아닌 급수 $f$ 에서 계수 $a_n\ne 0$ 인 가장 작은 $n$ 을 $f$ 의 **차수(order)** 라 하고 $v(f)$ 로 쓴다. $v(0)=\infty$ 로 둔다. $v(t-t^2)=1$ 이고 $v(1/(t-t^2))=-1$ 이다.

## 유수

급수 $f$ 의 $t^{-1}$ 계수 $a_{-1}$ 을 $f$ 의 **유수(residue)** 라 하고 $\mathrm{Res}\thinspace f$ 로 쓴다. $\mathrm{Res}(t^{-2}+3t^{-1}+5)=3$ 이다.

**형식적 미분(formal derivative)** 은 $t^n$ 을 $nt^{n-1}$ 로 보내고 계수별로 더한 것이다. 극한을 쓰지 않고 정의된다.

# 성질

## 체

$k((t))$ 는 체다.

$0$ 이 아닌 $f$ 를 $f=t^ng$ 로 쓴다. $n=v(f)$ 이고 $g=c_0+c_1t+c_2t^2+\cdots$ 은 $c_0\ne 0$ 인 멱급수다. $g$ 의 역원 $h=b_0+b_1t+\cdots$ 는 $gh=1$ 의 계수를 차수별로 맞추어 얻은 다음 식으로 정해진다.

$$
\begin{gathered}
b_0=\frac{1}{c_0}\cr
b_m=-\frac{1}{c_0}\sum c_ib_{m-i}
\end{gathered}
$$

둘째 식은 $m\ge 1$ 에서 쓰고, 합은 $i=1$ 부터 $m$ 까지에 걸친다. 그러면 $f^{-1}=t^{-n}h$ 다. 같은 계산이 $k\lbrack\lbrack t\rbrack\rbrack$ 의 가역원이 상수항이 $0$ 이 아닌 멱급수라는 것도 보인다.

## 차수의 성질

$v$ 는 다음 두 식을 만족한다.

$$
\begin{gathered}
v(fg)=v(f)+v(g)\cr
v(f+g)\ge\min\lbrace v(f),v(g)\rbrace
\end{gathered}
$$

첫째 식은 두 급수의 가장 낮은 차수 계수의 곱 $a_{v(f)}b_{v(g)}$ 가 $0$ 이 아니라는 데서, 둘째 식은 두 급수가 $\min$ 보다 낮은 차수의 항을 갖지 않는다는 데서 나온다. $v$ 는 [이산부값환](discrete-valuation-rings.md)의 이산부값이고, 그 부값환은 $v(f)\ge 0$ 인 원소들, 곧 $k\lbrack\lbrack t\rbrack\rbrack$ 다. 따라서 $k\lbrack\lbrack t\rbrack\rbrack$ 는 균등화원이 $t$ 인 이산부값환이고 $k((t))$ 는 그 분수체다.

## 유리함수의 전개

유리함수체 $k(t)$ 는 $k((t))$ 에 들어간다. $p/q$ 에서 $q=t^ng$ 이고 $g$ 의 상수항이 $0$ 이 아니면 $g^{-1}$ 이 멱급수이므로 $p/q=t^{-n}pg^{-1}$ 이 Laurent 급수다. 직관 절의 $1/(t-t^2)$ 가 이 전개다.

거꾸로 $k((t))$ 의 원소가 모두 유리함수는 아니다. 유리함수의 전개는 계수열이 선형점화식을 만족하므로, 계수가 $a_n=1/n!$ 인 급수 $1+t+t^2/2!+t^3/3!+\cdots$ 같은 것은 $\mathbb Q(t)$ 에 들지 않는다.

$t$ 진 거리 $\lvert f\rvert=2^{-v(f)}$ 로 재면 $k((t))$ 는 $k(t)$ 의 완비화다. $f$ 의 항을 $t^m$ 까지만 남긴 Laurent 다항식들이 $m\to\infty$ 에서 $f$ 로 수렴하고, 이 거리로 Cauchy 인 열은 차수마다 계수가 결국 고정되어 극한이 있다.

## 미분과 유수

미분의 유수는 $0$ 이다. $t^n$ 의 미분 $nt^{n-1}$ 이 $t^{-1}$ 항이 되는 것은 $n=0$ 일 때뿐이고, 그때 계수가 $0$ 이기 때문이다.

$f\ne 0$ 이면 로그 미분의 유수가 차수 $v(f)$ 를 $k$ 의 원소로 본 값이다. 곧 다음 등식이 성립한다.

$$
\mathrm{Res}\frac{f'}{f}=v(f)
$$

$f=t^ng$ 이고 $g$ 의 상수항이 $0$ 이 아니면 $f'/f=n/t+g'/g$ 이고, $g'/g$ 는 멱급수이므로 유수가 $0$ 이다. 복소함수의 [유수 정리](residue-theorem.md)에서 영점의 위수를 세는 공식이 이 식의 수렴하는 경우다.

## 대수적으로 닫혀 있지 않음

$\mathbb C((t))$ 에는 $t$ 의 제곱근이 없다. $f^2=t$ 이면 $2v(f)=v(t)=1$ 이어야 하는데 $v(f)$ 는 정수다. $t^{1/n}$ 을 더한 체 $\mathbb C((t^{1/n}))$ 들의 합집합이 $\mathbb C((t))$ 의 대수적 폐포라는 것이 Newton–Puiseux 정리(Newton–Puiseux theorem)이고, 그 원소를 [Puiseux 급수](puiseux-series.md)라 한다.

## p 진수와 맺는 대응

[p 진수](p-adic-numbers.md)체 $\mathbb Q_p$ 와 $\mathbb F_p((t))$ 는 둘 다 완비 이산부값체이고 잉여체가 $\mathbb F_p$ 다. $\mathbb Q_p$ 의 원소는 $0\le a_n\lt p$ 인 자릿수로 $a_Np^N+a_{N+1}p^{N+1}+\cdots$ 으로 적히고, $\mathbb F_p((t))$ 의 원소는 $a_Nt^N+a_{N+1}t^{N+1}+\cdots$ 으로 적힌다. 차이는 덧셈에서 받아올림이 있는지다. $\mathbb Q_p$ 의 표수는 $0$ 이고 $\mathbb F_p((t))$ 의 표수는 $p$ 다.

# 활용

- 계수 뽑기. [Lagrange 반전 공식](lagrange-inversion.md)은 역함수의 계수를 형식적 Laurent 급수의 유수로 적고, 미분의 유수가 $0$ 이라는 성질로 증명된다.
- 고립 특이점. 복소함수가 고립 특이점 $c$ 에서 극을 가지면 그 Laurent 전개는 $\mathbb C((z-c))$ 의 원소이고, [유수 정리](residue-theorem.md)의 유수가 이 급수의 유수다.
- 양의 표수의 국소체. $\mathbb F_q((t))$ 는 유한체 위 곡선의 함수체를 한 점에서 완비화한 체이고, 정수론에서 $\mathbb Q_p$ 의 유한 확대와 나란히 국소체로 다룬다.
- 정점 작용소. [정점작용소대수](vertex-operator-algebras.md)는 벡터마다 계수가 작용소인 형식적 Laurent 급수를 대응시킨다.
- 대수곡선. 곡선의 한 점에서 국소 좌표 $t$ 를 고르면 그 점 근처의 유리함수와 미분형식이 $k((t))$ 와 $k((t))\thinspace dt$ 의 원소로 전개되고, 미분형식의 유수가 [Serre 쌍대성](serre-duality.md)의 짝짓기에 쓰인다.

# 연관 문서

## 선수지식

- [Laurent 다항식](laurent-polynomials.md)
- [멱급수](power-series.md)

## 더 알아보기

- [Puiseux 급수](puiseux-series.md)
- [Lagrange 반전 공식](lagrange-inversion.md)

#ring_theory #algebra #number_theory #complex_analysis
