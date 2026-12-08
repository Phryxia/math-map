# Abel–Dini 정리

# 개요

**Abel–Dini 정리(Abel–Dini theorem)** 는 발산하는 양수 급수의 항을 부분합으로 나누어도 여전히 발산하고, 부분합의 $1+\varepsilon$ 제곱으로 나누면 수렴한다는 정리다. [조화급수](harmonic-series.md) $\sum 1/n$ 은 발산하고 $\sum 1/n^2$ 은 수렴한다. 그 사이에 $1/n$ 보다 훨씬 빨리 줄어들면서도 발산하는 급수가 있는가가 물음이다.

Abel–Dini 정리는 발산하는 급수 하나에서 항이 더 빨리 줄어드는 발산 급수를 만들어 답한다. 같은 일을 되풀이할 수 있으므로 가장 느리게 발산하는 급수는 없다.

# 직관

조화급수의 발산은 $n+1$ 째 항부터 $2n$ 째 항까지의 합으로 보인다. 그 $n$ 개 항은 모두 $1/(2n)$ 이상이므로 합이 $1/2$ 이상이고, 이런 묶음이 끝없이 있으므로 급수가 발산한다.

이 계산에서 $1/k$ 은 $1$ 을 $k$ 개 더한 값 $k$ 로 $1$ 을 나눈 것이다. 같은 계산을 조화급수 자신에 하면, $1/k$ 을 조화급수의 처음 $k$ 개 항의 합 $H\_k$ 로 나눈 급수 $\sum 1/(kH\_k)$ 이 나온다. $H\_n$ 이 $H\_m$ 의 절반 아래가 되는 $m$ 을 잡으면 $n+1$ 째 항부터 $m$ 째 항까지는 모두 분모가 $H\_m$ 이하이므로 합이 $(H\_m-H\_n)/H\_m\ge 1/2$ 이다. 그래서 $\sum 1/(kH\_k)$ 도 발산한다.

$H\_k$ 는 $\log k$ 쯤으로 커지므로 $\sum 1/(k\log k)$ 도 발산한다. 이 급수의 항은 $1/k$ 보다 $\log k$ 배 작다. 같은 일을 $1/(k\log k)$ 에 다시 하면 $\sum 1/(k\log k\log\log k)$ 이 발산한다.

# 정의

Abel–Dini 정리는 다음이다[^1]. 양수 수열 $(a\_n)$ 의 급수가 발산하고 $S\_n=a\_1+\cdots+a\_n$ 이면, 모든 $\varepsilon\gt 0$ 에 대해 다음이 성립한다.

$$
\sum_{n\ge 1}\frac{a_n}{S_n}=\infty,\qquad \sum_{n\ge 1}\frac{a_n}{S_n^{1+\varepsilon}}\lt\infty
$$

$a\_n=1$ 이면 $S\_n=n$ 이므로 첫째 급수는 조화급수이고 둘째 급수는 $\sum 1/n^{1+\varepsilon}$ 이다. 직관 절의 $\sum 1/(kH\_k)$ 은 $a\_n=1/n$ 일 때의 첫째 급수다.

수렴하는 급수에도 같은 꼴의 정리가 있다. 양수 급수 $\sum a\_n$ 이 수렴하고 꼬리합을 $r\_n=\sum_{k\ge n}a_k$ 로 두면, $0\lt\varepsilon$ 에 대해 다음이 성립한다[^1].

$$
\sum_{n\ge 1}\frac{a_n}{r_n}=\infty,\qquad \sum_{n\ge 1}\frac{a_n}{r_n^{1-\varepsilon}}\lt\infty
$$

# 성질

## 발산 쪽의 증명

$n\lt m$ 이면 $k=n+1,\dots,m$ 에서 $S\_k\le S\_m$ 이므로 다음이 성립한다.

$$
\sum_{k=n+1}^{m}\frac{a_k}{S_k}\ge\frac{S_m-S_n}{S_m}=1-\frac{S_n}{S_m}
$$

$S\_m\to\infty$ 이므로 $n$ 을 고정하고 $m$ 을 키우면 우변이 $1$ 로 간다. $n$ 째 항 뒤의 묶음 합이 언제나 $1/2$ 을 넘게 잡히므로 부분합이 수렴하지 않는다. 꼬리합 쪽도 $\sum_{k=n}^{m}a_k/r_k\ge (r_n-r_{m+1})/r_n$ 에서 같은 방법으로 나온다.

## 수렴 쪽의 증명

$k\ge 2$ 이면 구간 $\lbrack S\_{k-1},S\_k\rbrack$ 에서 $x\le S\_k$ 이므로 다음이 성립한다.

$$
\frac{a_k}{S_k^{1+\varepsilon}}=\frac{S_k-S_{k-1}}{S_k^{1+\varepsilon}}\le\int_{S_{k-1}}^{S_k}\frac{dx}{x^{1+\varepsilon}}
$$

$k$ 에 대해 더하면 우변은 $\int_{S_1}^{\infty}x^{-1-\varepsilon}\thinspace dx=S\_1^{-\varepsilon}/\varepsilon$ 이하이므로 급수가 수렴한다. 꼬리합 쪽은 $a\_k=r\_k-r\_{k+1}$ 과 구간 $\lbrack r\_{k+1},r\_k\rbrack$ 위의 $x^{\varepsilon-1}$ 의 적분으로 같은 계산을 한다.

## 비교의 한계

비교판정은 주어진 급수를 수렴이나 발산이 알려진 급수와 견준다. 그런데 발산하는 $\sum a\_n$ 이 무엇이든 $b\_n=a\_n/S\_n$ 은 발산하고 $b\_n/a\_n=1/S\_n\to 0$ 이다. 수렴하는 $\sum a\_n$ 이 무엇이든 $c\_n=a\_n/\sqrt{r\_n}$ 은 수렴하고 $c\_n/a\_n\to\infty$ 이다. 그래서 급수 하나와의 비교로는 모든 양수 급수를 판정할 수 없다[^2].

## 반복과 로그 척도

$a\_n=1$ 에서 시작해 첫째 급수를 되풀이해 만들면 부분합이 차례로 $n$, $\log n$, $\log\log n$ 쯤으로 커지고 다음 급수들이 발산한다.

$$
\sum\frac1n,\qquad\sum\frac{1}{n\log n},\qquad\sum\frac{1}{n\log n\log\log n}
$$

각 단계에서 분모의 마지막 인수에 $1+\varepsilon$ 제곱을 붙이면 둘째 급수가 되어 수렴한다. [Cauchy 응집 판정](cauchy-condensation-test.md)으로도 같은 결론이 나온다.

# 활용

- [Kummer 판정](kummer-test.md). 발산하는 급수에 $p\_n=S\_n/a\_n$ 을 넣으면 $K\_n=-1$ 이고, $\sum 1/p\_n=\sum a\_n/S\_n$ 이 발산한다는 것을 이 정리로 확인한다. 어떤 양수 급수든 알맞은 수열 하나로 판정된다는 결론이 여기서 나온다.
- 판정의 위계. [Raabe 판정](raabe-test.md), Bertrand 판정처럼 비교 대상을 $\sum n^{-p}$, $\sum 1/(n(\log n)^p)$ 으로 바꿔 가는 판정이 끝나지 않는 이유가 비교의 한계 절의 결론이다.

[^1]: K. Knopp, *Theory and Application of Infinite Series*, Blackie, 1951, §39. 발산 쪽은 N. H. Abel(1828)이, 수렴 쪽과 꼬리합의 정리는 U. Dini(1867)가 보였다.
[^2]: P. du Bois-Reymond, "Eine neue Theorie der Convergenz und Divergenz von Reihen mit positiven Gliedern", Journal für die reine und angewandte Mathematik 76 (1873), 61–91.

# 연관 문서

## 선수지식

- [조화급수](harmonic-series.md)

## 더 알아보기

- [Kummer 판정](kummer-test.md)

#analysis #number_theory
