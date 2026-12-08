# Kummer 판정

# 개요

**Kummer 판정(Kummer's test)** 은 양수 급수의 수렴을, 미리 고른 양수열 $(p\_n)$ 과 이웃한 항의 비를 섞은 값 $p\_n a\_n/a\_{n+1}-p\_{n+1}$ 의 부호로 정하는 방법이다. 평면 격자에서 무작위로 걷는 점이 원점에 돌아오는 횟수의 기댓값은 양수 급수 $\sum b\_n$ 이고, 이 급수는 비율판정으로도 [Raabe 판정](raabe-test.md)으로도 판정되지 않는다.

Kummer 판정은 $(p\_n)$ 을 바꿔 끼우면 비율판정, Raabe 판정, 그보다 섬세한 판정이 차례로 나오는 틀이다. $p\_n=n\log n$ 을 넣으면 위의 급수가 발산한다는 것이 나온다.

# 직관

평면 격자의 단순 무작위 걷기가 $2n$ 걸음 뒤 원점에 있을 확률은 다음 값이다.

$$
b_n=\left(\frac{1}{4^n}\binom{2n}{n}\right)^2
$$

이웃한 항의 비는 다음과 같다.

$$
\frac{b_n}{b_{n+1}}=\frac{(2n+2)^2}{(2n+1)^2}
$$

이 비는 $1$ 로 가므로 비율판정은 말하지 않는다. Raabe 판정의 값을 구하면 다음과 같다.

$$
n\left(\frac{b_n}{b_{n+1}}-1\right)=\frac{n(4n+3)}{(2n+1)^2}\to 1
$$

극한이 경계값 $1$ 이므로 Raabe 판정도 말하지 않는다.

Raabe 판정의 수렴 쪽 증명은 $n b\_n$ 이 끝내 감소한다는 데서 나온다. 수열 $n$ 을 곱해 단조로 만드는 데 실패했으니 곱하는 수열을 $n\log n$ 으로 바꾼다. $(n\log n)b\_n$ 이 끝내 증가하면 $b\_n$ 은 $1/(n\log n)$ 의 상수배 이상이고, $\sum 1/(n\log n)$ 은 발산하므로 $\sum b\_n$ 도 발산한다.

# 정의

Kummer 판정은 다음 정리다[^1]. 양수 수열 $(a\_n)$ 과 $(p\_n)$ 에 대해 다음과 같이 둔다.

$$
K_n=p_n\frac{a_n}{a_{n+1}}-p_{n+1}
$$

- $\liminf K\_n\gt 0$ 이면 $\sum a\_n$ 은 수렴한다.
- $\sum 1/p\_n$ 이 발산하고 어떤 $N$ 이후로 $K\_n\le 0$ 이면 $\sum a\_n$ 은 발산한다.

직관 절의 $b\_n$ 에 $p\_n=n\log n$ 을 넣으면 $K\_n\to -1$ 이다. 계산은 Bertrand 판정 절에 있다. $K\_n$ 이 끝내 음수이고 $\sum 1/(n\log n)$ 이 발산하므로 $\sum b\_n$ 은 발산한다.

# 성질

## 증명

$\liminf K\_n\gt 0$ 이면 $0\lt c$ 와 $N$ 이 있어 $n\ge N$ 에서 $K\_n\ge c$ 다. 양변에 $a\_{n+1}$ 을 곱하면 다음이 나온다.

$$
p_n a_n-p_{n+1}a_{n+1}\ge c\thinspace a_{n+1}
$$

$p\_n a\_n$ 은 $N$ 이후로 감소하는 양수 수열이다. 부등식을 $n=N,\dots,M$ 에서 더하면 좌변이 상쇄되어 $c\sum_{n=N}^{M}a_{n+1}\le p_N a_N$ 이므로 부분합이 유계이고 급수가 수렴한다.

$K\_n\le 0$ 이면 $p\_n a\_n\le p\_{n+1}a\_{n+1}$ 이므로 $p\_n a\_n\ge p\_N a\_N$ 이다. 그러면 $a\_n\ge p\_N a\_N/p\_n$ 이고, $\sum 1/p\_n$ 과 비교하면 발산한다.

## 비율판정과 Raabe 판정

$p\_n=1$ 이면 $K\_n=a\_n/a\_{n+1}-1$ 이다. $\liminf K\_n\gt 0$ 은 $\limsup a\_{n+1}/a\_n\lt 1$ 과 같으므로 [급수의 수렴판정](series-convergence.md)의 비율판정이 나온다.

$p\_n=n$ 이면 $K\_n=n(a\_n/a\_{n+1}-1)-1$ 이다. Raabe 판정의 극한 $R$ 에 대해 $K\_n\to R-1$ 이고, $\sum 1/n$ 은 [조화급수](harmonic-series.md)라 발산하므로 $R\gt 1$ 이면 수렴, $R\lt 1$ 이면 발산이라는 Raabe 판정이 나온다.

## Bertrand 판정

$p\_n=n\log n$ 을 넣는다. 이웃한 항의 비를 다음 꼴로 쓰고 $\theta\_n$ 을 정의한다.

$$
\frac{a_n}{a_{n+1}}=1+\frac1n+\frac{\theta_n}{n\log n}
$$

대입하면 $K\_n=\theta\_n-(n+1)\log(1+1/n)$ 이고 둘째 항은 $1$ 로 가므로 $K\_n$ 과 $\theta\_n-1$ 의 차가 $0$ 으로 간다. $\sum 1/(n\log n)$ 은 [Cauchy 응집 판정](cauchy-condensation-test.md)에 따라 발산한다. 그래서 $\lim\theta\_n\gt 1$ 이면 수렴하고 $\lim\theta\_n\lt 1$ 이면 발산한다. 이것을 Bertrand 판정(Bertrand's test)이라 한다.

직관 절의 $b\_n$ 에서는 다음이 나온다.

$$
\theta_n=\log n\left(\frac{n(4n+3)}{(2n+1)^2}-1\right)=-\frac{(n+1)\log n}{(2n+1)^2}\to 0
$$

$\lim\theta\_n=0\lt 1$ 이므로 $\sum b\_n$ 은 발산하고, 평면의 무작위 걷기는 원점에 무한히 돌아온다.

## Gauss 판정의 증명

Raabe 판정 문서의 Gauss 판정은 어떤 $\varepsilon\gt 0$ 과 유계 수열 $(c\_n)$ 에 대해 다음 꼴이면 $h\gt 1$ 일 때 수렴, $h\le 1$ 일 때 발산이라는 정리다.

$$
\frac{a_n}{a_{n+1}}=1+\frac hn+\frac{c_n}{n^{1+\varepsilon}}
$$

$h\ne 1$ 이면 Raabe 판정의 극한이 $h$ 이므로 결론이 나온다. $h=1$ 이면 Bertrand 판정의 $\theta\_n$ 은 $c\_n\log n/n^{\varepsilon}$ 이고 $0$ 으로 가므로 발산한다.

## 모든 급수를 판정하는 수열

양수 급수 $\sum a\_n$ 이 수렴하면 $p\_n=(\sum_{k\gt n}a_k)/a_n$ 으로 두었을 때 $K\_n=1$ 이다. 발산하면 $p\_n=(a\_1+\cdots+a\_n)/a\_n$ 으로 두었을 때 $K\_n=-1$ 이고, [Abel–Dini 정리](abel-dini-theorem.md)에 따라 $\sum 1/p\_n$ 이 발산한다. 그래서 어떤 양수 급수든 알맞은 $(p\_n)$ 하나로 판정된다. 다만 이 $(p\_n)$ 은 급수의 합이나 부분합을 알아야 만들 수 있다.

# 활용

- 판정의 위계. $p\_n=1$, $n$, $n\log n$, $n\log n\log\log n$ 을 차례로 넣으면 비교 대상 급수가 등비급수, $\sum n^{-p}$, $\sum 1/(n(\log n)^p)$ 로 바뀌며 판정이 섬세해진다. 앞 판정이 경계에서 멈추면 다음 판정을 쓴다.
- [무작위 걷기](random-walks.md)의 재귀성. 원점에 돌아올 확률의 합이 발산하는지를 Bertrand 판정이나 Gauss 판정으로 정한다.
- 초기하급수의 수렴. 계수의 비가 $n$ 의 유리함수인 급수는 Gauss 판정으로 경계에서의 수렴 여부가 정해진다.

[^1]: E. E. Kummer, "Über die Convergenz und Divergenz der unendlichen Reihen", Journal für die reine und angewandte Mathematik 13 (1835), 171–184. Bertrand 판정, Gauss 판정과 함께 K. Knopp, *Theory and Application of Infinite Series*, Blackie, 1951 에 정리되어 있다.

# 연관 문서

## 선수지식

- [Raabe 판정](raabe-test.md)
- [Abel–Dini 정리](abel-dini-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #probability
