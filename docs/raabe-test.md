# Raabe 판정

# 개요

**Raabe 판정(Raabe's test)** 은 이웃한 항의 비가 $1$ 로 가서 비율판정이 결론을 내지 못하는 양수 급수를, 그 비가 $1$ 에서 얼마나 빨리 벗어나는지로 판정하는 방법이다. 동전을 $2n$ 번 던져 앞면과 뒷면이 꼭 반씩 나올 확률 $a_n$ 은 이웃한 항의 비가 $(2n+1)/(2n+2)$ 이라 $1$ 로 간다. Raabe 판정은 이 비가 $1$ 과 $1/(2n)$ 쯤 차이 난다는 것을 보고 $\sum a_n$ 이 발산한다는 결론을 얻는다.

# 직관

동전을 $2n$ 번 던져 앞면이 꼭 $n$ 번 나올 확률은 $a_n=\binom{2n}{n}/4^n$ 이다. $a_1=1/2$, $a_2=3/8$, $a_3=5/16$ 이고, 이웃한 항의 비는 다음과 같다.

$$
\frac{a_{n+1}}{a_n}=\frac{(2n+2)(2n+1)}{4(n+1)^2}=\frac{2n+1}{2n+2}
$$

이 비는 $1$ 로 가므로 [급수의 수렴판정](series-convergence.md)의 비율판정은 아무것도 말하지 않는다. $\sum 1/n$ 과 $\sum 1/n^2$ 도 비가 $1$ 로 가고 하나는 발산, 하나는 수렴한다.

두 급수를 가르는 것은 비가 $1$ 에 다가가는 빠르기다. $a_n=n^{-p}$ 이면 $a_n/a_{n+1}=(1+1/n)^p$ 이고 이 값은 $1+p/n$ 쯤이다. 비에서 $1$ 을 빼고 $n$ 을 곱하면 지수 $p$ 가 나오고, $\sum n^{-p}$ 는 $p\gt 1$ 일 때 수렴한다.

동전 확률에서는 $a_n/a_{n+1}-1=1/(2n+1)$ 이고 $n$ 을 곱하면 $1/2$ 로 간다. 이 급수는 $n^{-1/2}$ 처럼 줄어드는 셈이라 발산한다.

# 정의

Raabe 판정은 다음 정리다[^1]. 양수 수열 $(a_n)$ 에 대해 다음 극한이 존재한다고 한다.

$$
R=\lim_{n\to\infty}n\left(\frac{a_n}{a_{n+1}}-1\right)
$$

$R\gt 1$ 이면 $\sum a_n$ 은 수렴하고, $R\lt 1$ 이면 발산한다. $R=1$ 이면 판정하지 않는다.

직관 절의 $a_n=\binom{2n}{n}/4^n$ 은 $n/(2n+1)\to 1/2$ 이므로 $R=1/2$ 이고 $\sum a_n$ 은 발산한다. 같은 수열을 세제곱한 $a_n^3$ 에서는 다음이 성립한다.

$$
n\left(\left(\frac{2n+2}{2n+1}\right)^3-1\right)\to\frac{3}{2}
$$

$R=3/2\gt 1$ 이므로 $\sum a_n^3$ 은 수렴한다.

# 성질

## 증명

$R\gt 1$ 이면 $1\lt r\lt R$ 인 $r$ 을 잡는다. 어떤 $N$ 이후로 $n(a_n/a_{n+1}-1)\ge r$ 이고, 양변에 $a_{n+1}$ 을 곱해 정리하면 다음이 나온다.

$$
na_n-(n+1)a_{n+1}\ge(r-1)a_{n+1}\gt 0
$$

그래서 $na_n$ 은 $N$ 이후로 감소하는 양수 수열이다. 이 부등식을 $n=N,\dots,M$ 에 대해 더하면 좌변이 상쇄되어 $(r-1)\sum_{n=N}^{M}a_{n+1}\le Na_N$ 이다. 부분합이 유계이므로 급수가 수렴한다.

$R\lt 1$ 이면 어떤 $N$ 이후로 $n(a_n/a_{n+1}-1)\le 1$ 이고, 정리하면 $na_n\le(n+1)a_{n+1}$ 이다. $na_n$ 이 증가하므로 $a_n\ge Na_N/n$ 이고, [조화급수](harmonic-series.md)와 비교하면 발산한다.

## 경계의 예

$R=1$ 이면 두 결론이 모두 가능하다. $a_n=1/n$ 은 $R=1$ 이고 발산한다. $a_n=1/(n(\log n)^2)$ 도 $R=1$ 이지만 [Cauchy 응집 판정](cauchy-condensation-test.md)에 따라 수렴한다.

## Gauss 판정

비를 한 항 더 전개하면 $R=1$ 인 경우도 판정된다. 어떤 $\varepsilon\gt 0$ 과 유계 수열 $(c_n)$ 에 대해 다음과 같이 쓰인다고 한다.

$$
\frac{a_n}{a_{n+1}}=1+\frac{h}{n}+\frac{c_n}{n^{1+\varepsilon}}
$$

그러면 $h\gt 1$ 일 때 수렴하고 $h\le 1$ 일 때 발산한다. 이것을 **Gauss 판정(Gauss's test)** 이라 한다. $h=1$ 일 때 발산하는 것이 Raabe 판정과 다른 점이다.

직관 절의 수열을 제곱한 $a_n^2$ 은 다음과 같다.

$$
\left(\frac{2n+2}{2n+1}\right)^2=1+\frac{4n+3}{(2n+1)^2}=1+\frac{1}{n}+O\left(\frac{1}{n^2}\right)
$$

$h=1$ 이므로 $\sum a_n^2$ 은 발산한다.

# 활용

- [무작위 걷기](random-walks.md)의 재귀성. 평면 격자의 단순 무작위 걷기가 $2n$ 걸음 뒤 원점에 있을 확률은 $a_n^2$ 이고, 원점에 돌아오는 횟수의 기댓값은 $\sum a_n^2$ 이다. Gauss 판정으로 이 급수가 발산하므로 걷기는 재귀적이다. 직선 위의 걷기는 같은 확률이 $a_n$ 이고 $R=1/2$ 이라 역시 재귀적이다.
- 초기하급수의 수렴. 계수의 비가 $n$ 의 유리함수인 급수는 Gauss 판정으로 $x=1$ 에서의 수렴 여부가 정해진다.

[^1]: J. L. Raabe, "Untersuchungen über die Convergenz und Divergenz der Reihen", Zeitschrift für Physik und Mathematik 10 (1832), 41–74. 현대적 서술과 Gauss 판정은 K. Knopp, *Theory and Application of Infinite Series*, Blackie, 1951.

# 연관 문서

## 선수지식

- [급수의 수렴판정](series-convergence.md)

## 더 알아보기

- [Kummer 판정](kummer-test.md)

#analysis #probability
