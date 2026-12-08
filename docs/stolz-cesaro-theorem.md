# Stolz–Cesàro 정리

# 개요

**Stolz–Cesàro 정리(Stolz–Cesàro theorem)** 는 분모가 끝없이 커지는 두 수열의 비의 극한을, 한 걸음마다 늘어난 양의 비의 극한으로 구하는 정리다. 제곱수 $1, 4, 9, \dots, n^2$ 을 모두 더해 $n^3$ 으로 나눈 값이 $n$ 이 커질 때 어디로 가는지는, 그 합을 $n$ 의 다항식으로 적은 식을 모르면 바로 알 수 없다. 이 정리는 한 걸음에 분자가 $(n+1)^2$, 분모가 $3n^2+3n+1$ 만큼 늘어난다는 것만 보고 극한 $1/3$ 을 얻는다.

# 직관

분자와 분모를 다음과 같이 두고, $n$ 걸음 동안 쌓인 양으로 본다.

$$
A_n=1^2+2^2+\cdots+n^2,\qquad B_n=n^3
$$

$n$ 에서 $n+1$ 로 한 걸음 갈 때 분자는 $(n+1)^2$ 만큼 늘어나고, 분모는 다음만큼 늘어난다.

$$
(n+1)^3-n^3=3n^2+3n+1
$$

한 걸음의 증가량의 비는 $n=1$ 에서 $4/19\approx 0.21$, $n=10$ 에서 $121/331\approx 0.366$, $n=100$ 에서 $10201/30301\approx 0.3367$ 이다. 분자와 분모를 나누어 보면 $3n^2$ 이 앞서므로 이 비는 $1/3$ 으로 간다.

쌓인 양의 비는 $n=10$ 에서 $385/1000=0.385$, $n=100$ 에서 $338350/1000000=0.33835$ 이다. 이 비도 $1/3$ 으로 다가간다.

어느 걸음부터 증가량의 비가 모두 $1/3$ 근처에 있으면, 그 걸음 뒤에 쌓인 분자는 그 뒤에 쌓인 분모의 약 $1/3$ 이다. 그 걸음 앞에 쌓인 양은 고정된 수이고 분모는 끝없이 커지므로, 앞의 양이 전체 비에 주는 영향은 사라진다. 그래서 쌓인 양의 비도 $1/3$ 으로 간다.

# 정의

Stolz–Cesàro 정리는 다음 정리다[^1]. 실수 수열 $(b_n)$ 이 순증가하고 $b_n\to+\infty$ 라 한다. 실수 수열 $(a_n)$ 에 대해 다음 극한이 존재하면

$$
\lim_{n\to\infty}\frac{a_{n+1}-a_n}{b_{n+1}-b_n}=L
$$

다음이 성립한다.

$$
\lim_{n\to\infty}\frac{a_n}{b_n}=L
$$

$L$ 은 실수이거나 $\pm\infty$ 다. 직관 절의 $a_n=A_n$, $b_n=n^3$ 에서 증가량의 비는 다음과 같다.

$$
\frac{(n+1)^2}{3n^2+3n+1}=\frac{1+2/n+1/n^2}{3+3/n+1/n^2}\to\frac{1}{3}
$$

그러므로 $A_n/n^3\to 1/3$ 이다.

# 성질

## 증명

$L$ 이 실수인 경우를 보인다. $\varepsilon\gt 0$ 이 주어지면 어떤 $N$ 이 있어 $k\ge N$ 일 때 다음이 성립한다. $b_{k+1}-b_k\gt 0$ 이므로 비의 부등식에 분모를 곱해도 방향이 바뀌지 않는다.

$$
(L-\varepsilon)(b_{k+1}-b_k)\le a_{k+1}-a_k\le(L+\varepsilon)(b_{k+1}-b_k)
$$

$k=N,\dots,n-1$ 에 대해 더하면 가운데 항이 상쇄되어 다음이 나온다.

$$
(L-\varepsilon)(b_n-b_N)\le a_n-a_N\le(L+\varepsilon)(b_n-b_N)
$$

$b_n\gt 0$ 인 $n$ 에서 양변을 $b_n$ 으로 나누면 $a_N/b_n$ 과 $b_N/b_n$ 은 $b_n\to\infty$ 이므로 $0$ 으로 간다. 그래서 $a_n/b_n$ 의 상극한은 $L+\varepsilon$ 이하, 하극한은 $L-\varepsilon$ 이상이다. $\varepsilon$ 은 임의이므로 $a_n/b_n\to L$ 이다. $L=+\infty$ 이면 위의 $L-\varepsilon$ 자리에 임의의 큰 수 $M$ 을 두고 왼쪽 부등식만 쓴다.

## 0/0 꼴

$a_n\to 0$, $b_n\to 0$ 이고 $(b_n)$ 이 순감소하면 같은 결론이 성립한다. $L$ 이 실수이면 $k\ge N$ 에서 증가량의 비가 $L$ 과 $\varepsilon$ 이내이고, $N\le n\lt m$ 에 대해 $k=n,\dots,m-1$ 을 더하면 다음이 나온다.

$$
(L-\varepsilon)(b_n-b_m)\le a_n-a_m\le(L+\varepsilon)(b_n-b_m)
$$

$m\to\infty$ 이면 $a_m$ 과 $b_m$ 이 $0$ 으로 가므로 $(L-\varepsilon)b_n\le a_n\le(L+\varepsilon)b_n$ 이다. $b_n\gt 0$ 으로 나누면 $a_n/b_n$ 이 $L$ 과 $\varepsilon$ 이내다.

## Cesàro 평균

$x_n\to L$ 이면 처음 $n$ 항의 산술평균도 $L$ 로 간다. $a_n=x_1+\cdots+x_n$, $b_n=n$ 으로 두면 증가량의 비가 $x_{n+1}$ 이므로 정리에서 바로 나온다. 이 평균을 **Cesàro 평균(Cesàro mean)** 이라 한다.

역은 성립하지 않는다. $x_n=(-1)^n$ 이면 $a_n$ 은 $-1$ 과 $0$ 을 오가므로 $a_n/n\to 0$ 이지만, $x_n$ 은 수렴하지 않는다. 같은 예가 정리의 역이 성립하지 않음을 보인다. $a_n/b_n$ 은 수렴하는데 증가량의 비 $x_{n+1}$ 은 극한이 없다.

## 곱과 거듭제곱근 판본

양수 수열 $(x_n)$ 에서 $x_{n+1}/x_n\to L$ 이고 $L\gt 0$ 이면 $\sqrt[n]{x_n}\to L$ 이다. $a_n=\log x_n$, $b_n=n$ 에 정리를 쓰면 증가량의 비가 $\log(x_{n+1}/x_n)\to\log L$ 이므로 $\log x_n/n\to\log L$ 이다.

$x_n=n!/n^n$ 이면 다음과 같다.

$$
\frac{x_{n+1}}{x_n}=\frac{(n+1)!\thinspace n^n}{n!\thinspace(n+1)^{n+1}}=\left(1+\frac{1}{n}\right)^{-n}\to\frac{1}{e}
$$

그러므로 $\sqrt[n]{n!}/n\to 1/e$ 다.

## L'Hôpital 법칙과의 관계

[L'Hôpital 법칙](lhopital-rule.md)은 두 함수의 비의 극한을 도함수의 비의 극한으로 구한다. Stolz–Cesàro 정리는 도함수 자리에 이웃한 항의 차를 둔 수열판이다. L'Hôpital 법칙의 조건 $g'\ne 0$ 에는 $(b_n)$ 의 순단조가, 무한대 꼴과 $0/0$ 꼴에는 정의와 앞 절의 두 꼴이 대응한다. 두 정리 모두 역이 성립하지 않는다.

# 활용

- 거듭제곱의 합의 증가 속도. $k^p$ 를 $k=1$ 부터 $n$ 까지 더해 $n^{p+1}$ 로 나눈 값은, 한 걸음의 증가량 $(n+1)^p$ 와, $(n+1)^{p+1}$ 에서 $n^{p+1}$ 을 뺀 값의 비가 $1/(p+1)$ 로 가므로 $1/(p+1)$ 로 간다. 직관 절은 $p=2$ 인 경우다.
- [Stirling 공식](stirling-formula.md)의 확인. 곱과 거듭제곱근 판본 절의 $\sqrt[n]{n!}/n\to 1/e$ 는 $n!$ 을 $\sqrt{2\pi n}(n/e)^n$ 으로 근사하는 Stirling 공식에서 $n$ 제곱근을 취한 결과와 같다.
- [Fejér 핵](fejer-kernel.md)의 Cesàro 평균. [Fourier 급수](fourier-series.md)의 부분합이 한 점에서 수렴하면 Cesàro 평균 절에 따라 Cesàro 평균도 같은 값으로 수렴한다.
- 알고리즘 실행 시간의 합. $k$ 번째 단계가 $k\log k$ 만큼 걸리면 총 시간 $\sum_{k\le n}k\log k$ 를 $n^2\log n$ 으로 나눈 값은 증가량의 비가 $1/2$ 로 가므로 $1/2$ 로 간다.

[^1]: O. Stolz, *Vorlesungen über allgemeine Arithmetik*, Teubner, 1885. 수열판의 증명은 G. Pólya, G. Szegő, *Problems and Theorems in Analysis I*, Springer, 1972, Part One 1장.

# 연관 문서

## 선수지식

- [수열의 극한](limits.md)

## 더 알아보기

- [Silverman–Toeplitz 정리](silverman-toeplitz-theorem.md)

#analysis #computation
