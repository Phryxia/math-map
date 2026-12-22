# 미분 엔트로피

# 개요

**미분 엔트로피(differential entropy)** 는 [확률밀도](probability-density.md)를 갖는 연속 확률변수에 [Shannon 엔트로피](entropy.md)의 식을 옮겨 적은 양 $-\int f\log f$ 다[^1]. 이산 확률변수의 엔트로피는 결과를 알아내는 데 필요한 평균 정보량이지만, 연속 확률변수는 값을 정확히 알아내려면 정보가 끝없이 필요해서 그 엔트로피가 무한대다. 미분 엔트로피는 이 무한대에서 측정 정밀도 탓으로 커지는 부분을 떼고 남은 유한한 부분이다.

그래서 이산 엔트로피와 성질이 다르다. 값이 음수일 수 있고, 변수의 단위를 바꾸면 값이 바뀐다. 두 변수의 차이를 재는 [KL divergence](kl-divergence.md)나 상호정보량은 이 문제가 없어서, 연속 변수의 정보이론은 미분 엔트로피를 이런 양의 부분으로 쓴다.

# 직관

$X$ 가 구간 $\lbrack 0,a\rbrack$ 의 균등분포를 따른다고 하자. 폭 $\Delta$ 의 칸으로 구간을 나누고 $X$ 가 든 칸의 번호를 $X^\Delta$ 라 하면, 칸이 $a/\Delta$ 개이고 각 칸의 확률이 같으므로 이산 엔트로피는 다음과 같다.

$$
H(X^\Delta)=\log\frac a\Delta=\log a-\log\Delta
$$

$\Delta\to 0$ 이면 $-\log\Delta$ 가 무한대로 가고, 이것이 측정을 정밀하게 할수록 늘어나는 정보다. 이 항을 빼고 남는 $\log a$ 가 분포 자체에 대한 양이다. $a=1/2$ 이면 이 값은 $-\log 2$ 로 음수다. 폭 $1/2$ 의 구간에 갇힌 변수는 폭 $1$ 의 구간에 갇힌 변수보다 한 비트 덜 불확실하고, 기준을 폭 $1$ 로 잡았기 때문에 음수가 나온다.

# 정의

$X$ 가 실수 값 확률변수이고 밀도 $f$ 를 가질 때 $X$ 의 미분 엔트로피는 다음과 같다[^1].

$$
h(X)=-\int f(x)\log f(x)\thinspace dx
$$

적분은 $f\gt 0$ 인 곳에서 하고, 로그의 밑이 $e$ 이면 단위는 nat 다. 여러 변수의 경우는 결합 밀도로 같은 식을 쓴다.

- 균등분포. $\lbrack 0,a\rbrack$ 에서 $f=1/a$ 이므로 $h=-\int_0^a\frac1a\log\frac1a\thinspace dx=\log a$ 다. 직관 절의 남는 항과 같다.
- [지수분포](exponential-distribution.md). $f(x)=\lambda e^{-\lambda x}$ 이면 $-\log f(x)=-\log\lambda+\lambda x$ 이고, 평균 $\mathbb E\lbrack X\rbrack=1/\lambda$ 를 넣으면 $h=1-\log\lambda$ 다[^1].
- [정규분포](normal-distribution.md). 평균이 $\mu$, 분산이 $\sigma^2$ 이면 $-\log f(x)$ 는 $\frac12\log(2\pi\sigma^2)$ 에 $(x-\mu)^2/(2\sigma^2)$ 을 더한 값이다. 둘째 항의 평균이 $\frac12$ 이므로 $h=\frac12\log(2\pi e\sigma^2)$ 다[^1].

# 성질

## 이산화의 극한

$f$ 가 연속이고 적분이 잘 정의되면 폭 $\Delta$ 로 이산화한 엔트로피와 미분 엔트로피 사이에 다음이 성립한다[^1].

$$
H(X^\Delta)+\log\Delta\longrightarrow h(X)\qquad(\Delta\to 0)
$$

$i$ 번째 칸의 확률은 그 칸의 어떤 점 $x_i$ 에서 $f(x_i)\Delta$ 와 같다. 그러므로 $H(X^\Delta)$ 는 $f(x_i)\Delta\log(f(x_i)\Delta)$ 들의 합에 음의 부호를 붙인 것이고, 로그를 둘로 나누면 $-\sum f(x_i)\log f(x_i)\thinspace\Delta$ 와 $-\log\Delta\sum f(x_i)\Delta$ 가 된다. 앞의 합은 $h(X)$ 의 Riemann 합이고, 뒤의 합에서 $f(x_i)\Delta$ 들의 합은 $1$ 이다.

## 음수와 척도

미분 엔트로피는 음수일 수 있다[^1]. 균등분포에서 $a\lt 1$ 이면 $\log a\lt 0$ 이고, 정규분포에서 $\sigma^2\lt 1/(2\pi e)$ 이면 $h\lt 0$ 이다.

평행이동으로는 값이 바뀌지 않지만 변수 변환에는 불변이 아니다[^1]. $Y=aX$ $(a\ne 0)$ 의 밀도는 $f(y/a)/\vert a\vert$ 이므로 치환 적분으로 다음이 나온다.

$$
h(aX)=h(X)+\log\vert a\vert
$$

같은 계산으로 $\mathbb R^n$ 의 가역 선형사상 $A$ 에서 $h(AX)=h(X)+\log\vert\det A\vert$ 다. 단위를 미터에서 센티미터로 바꾸면 $a=100$ 이고 값이 $\log 100$ 만큼 커진다. 회전과 평행이동은 $\vert\det A\vert=1$ 이라 값을 바꾸지 않는다[^1].

## 정규분포의 최대성

분산이 $\sigma^2$ 인 밀도 가운데 미분 엔트로피가 가장 큰 것은 정규분포다[^1]. 평균 $\mu$ 와 분산 $\sigma^2$ 이 같은 밀도 $g$ 와 정규 밀도 $\varphi$ 를 두면, KL divergence 가 음이 아니므로 다음이 성립한다.

$$
0\le\int g\log\frac g\varphi=-h(g)-\int g\log\varphi
$$

$\log\varphi$ 는 $x$ 의 이차식이라 $\int g\log\varphi$ 는 $g$ 의 평균과 분산에만 의존하고, 그래서 $\int\varphi\log\varphi=-h(\varphi)$ 와 같다. 곧 $h(g)\le h(\varphi)$ 이고, 등호는 $g=\varphi$ 일 때뿐이다.

## 상호정보량의 불변성

$X$, $Y$ 의 상호정보량 $I(X;Y)=h(X)-h(X\mid Y)$ 는 미분 엔트로피의 차이다. $X$ 를 $aX$ 로 바꾸면 두 항이 모두 $\log\vert a\vert$ 만큼 바뀌어 차이가 그대로다. 상호정보량은 더 넓게 비선형 위상동형으로 변수를 바꿔도 변하지 않고, 칸을 점점 잘게 나눈 이산 상호정보량의 극한과 같다[^1]. 이산화에서 생기는 $-\log\Delta$ 가 두 항에서 같이 빠지기 때문이다.

# 활용

- [상호정보량 추정](mutual-information-estimation.md). 연속 변수의 상호정보량은 미분 엔트로피로 $h(X)+h(Y)-h(X,Y)$ 와 같고, 그 문서는 밀도를 모를 때 이 양을 표본으로 어림하는 방법을 다룬다.
- 최대 엔트로피 분포. 평균이 정해진 양의 실수 위의 밀도 가운데서는 지수분포가, 평균과 분산이 정해진 실수 위의 밀도 가운데서는 정규분포가 미분 엔트로피를 가장 크게 한다. 제약만 알고 분포를 모를 때 이 분포를 기본값으로 쓴다.
- [엔트로피 불확정성 관계](entropic-uncertainty.md). 함수와 그 Fourier 변환의 제곱 크기를 밀도로 보면, 두 미분 엔트로피의 합에 하한이 있다.

[^1]: "Differential entropy", Wikipedia, https://en.wikipedia.org/wiki/Differential_entropy. 정의, 음수일 수 있음, 균등분포, 지수분포, 정규분포의 값, 분산이 정해졌을 때 정규분포의 최대성, 평행이동 불변성과 변수 변환에 대한 비불변성, 이산화의 극한, 상호정보량의 불변성을 다룬다.

# 연관 문서

## 선수지식

- [Shannon 엔트로피](entropy.md)
- [확률밀도](probability-density.md)

## 더 알아보기

아직 연결한 문서가 없다.

#information_theory #probability #statistics
