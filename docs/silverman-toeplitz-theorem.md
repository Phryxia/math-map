# Silverman–Toeplitz 정리

# 개요

**Silverman–Toeplitz 정리(Silverman–Toeplitz theorem)** 는 수열에 가중평균을 취하는 방법이 수렴하는 수열의 극한을 언제나 그대로 두는지를 가중치만 보고 판정하는 정리다. $1, 0, 1, 0, \dots$ 은 수렴하지 않지만 처음 $m$ 항을 고르게 평균하면 $1/2$ 로 간다. 이런 평균을 수렴하지 않는 수열에 쓰려면, 먼저 이미 수렴하는 수열에서는 원래 극한을 내놓아야 한다. 이 정리는 가중치를 늘어놓은 표가 세 조건을 만족하는지만 확인해서 그 여부를 정한다.

# 직관

$s_n=1/n$ 은 $0$ 으로 간다. 처음 $m$ 항의 평균을 $t_m$ 으로 둔다.

$$
t_m=\frac{s_1+s_2+\cdots+s_m}{m}
$$

[Stolz–Cesàro 정리](stolz-cesaro-theorem.md)에 따라 $t_m$ 도 $0$ 으로 간다. $s_n$ 이 $L$ 로 가면 언제나 $t_m$ 도 $L$ 로 간다.

다른 평균을 쓰면 극한이 바뀔 수 있다. $t_m=s_1$ 로 두면 첫 항에만 가중치 $1$ 을 주는 평균이고, $s_n=1/n$ 에서 $t_m=1$ 이다. 첫 항은 수열이 어디로 가는지와 관계가 없는데, 이 평균은 $m$ 이 커져도 첫 항을 놓지 않는다.

가중치의 합이 $1$ 이고 앞쪽 항을 결국 놓아도 극한이 바뀔 수 있다. $t_m=m s_m-(m-1)s_{m-1}$ 은 가중치가 $m$ 과 $-(m-1)$ 이고 합이 $1$ 이다. $s_n=(-1)^n/n$ 은 $0$ 으로 가지만, $t_m=(-1)^m+(-1)^m=2(-1)^m$ 은 수렴하지 않는다. 가중치의 크기가 끝없이 커져서 작은 차이를 키웠기 때문이다.

# 정의

## 행렬 합산법

실수 $c_{mn}$ $(m,n\ge 1)$ 을 늘어놓은 무한 행렬 $C$ 를 고정한다. 수열 $(s_n)$ 에서 다음 수열 $(t_m)$ 을 만드는 규칙을 **행렬 합산법(matrix summation method)** 이라 한다. 각 $m$ 에서 우변의 급수가 수렴해야 한다.

$$
t_m=\sum_{n=1}^{\infty}c_{mn}s_n
$$

직관 절의 고른 평균은 $n\le m$ 에서 $c_{mn}=1/m$, $n\gt m$ 에서 $c_{mn}=0$ 인 행렬이다. 이 평균을 **Cesàro 평균(Cesàro mean)** 이라 한다. $t_m=s_1$ 은 첫째 열만 $1$ 이고 나머지가 $0$ 인 행렬이다.

## 정칙성

$s_n\to s$ 인 모든 수열에서 $t_m$ 이 정의되고 $t_m\to s$ 이면 행렬 $C$ 를 **정칙(regular)** 이라 한다. Cesàro 평균은 정칙이고, $t_m=s_1$ 과 $t_m=m s_m-(m-1)s_{m-1}$ 은 정칙이 아니다.

## 정리

행렬 $C$ 가 정칙일 필요충분조건은 다음 셋이다[^1].

$$
\begin{aligned}
&\text{(가)}\quad \sup_m\sum_{n=1}^{\infty}\vert c_{mn}\vert\lt\infty\cr
&\text{(나)}\quad \lim_{m\to\infty}c_{mn}=0\quad(n\text{ 마다})\cr
&\text{(다)}\quad \lim_{m\to\infty}\sum_{n=1}^{\infty}c_{mn}=1
\end{aligned}
$$

Cesàro 평균은 행마다 절댓값의 합이 $1$ 이고, 열마다 $c_{mn}=1/m\to 0$ 이고, 행의 합이 $1$ 이므로 셋을 모두 만족한다. $t_m=s_1$ 은 첫째 열이 $0$ 으로 가지 않아 (나)를 어긴다. $t_m=m s_m-(m-1)s_{m-1}$ 은 행의 절댓값 합이 $2m-1$ 이라 (가)를 어긴다.

# 성질

## 충분성의 증명

$s_n=s+e_n$, $e_n\to 0$ 으로 쓰면 다음과 같다.

$$
t_m=s\sum_{n}c_{mn}+\sum_{n}c_{mn}e_n
$$

첫째 항은 (다)에 따라 $s$ 로 간다. (가)의 상한을 $K$ 라 한다. $\varepsilon\gt 0$ 에 대해 $n\ge N$ 이면 $\vert e_n\vert\lt\varepsilon$ 인 $N$ 을 잡는다.

둘째 항을 $n\lt N$ 과 $n\ge N$ 으로 나누면 뒤쪽은 절댓값이 $K\varepsilon$ 이하다. 앞쪽은 항이 유한 개이고 (나)에 따라 $0$ 으로 간다. 그래서 둘째 항의 상극한은 $K\varepsilon$ 이하이고, $\varepsilon$ 은 임의이므로 $0$ 이다.

## 필요성의 증명

$n$ 번째 항만 $1$ 이고 나머지가 $0$ 인 수열은 $0$ 으로 가고, 이 수열에서 $t_m=c_{mn}$ 이므로 (나)가 나온다. 모든 항이 $1$ 인 수열에서 $t_m=\sum_n c_{mn}$ 이므로 (다)가 나온다.

(가)는 [균등유계성 원리](uniform-boundedness.md)로 얻는다. $0$ 으로 가는 수열 전체에 상한 노름을 준 공간에서 $s\mapsto t_m$ 은 유계 선형범함수이고, 그 노름은 $\sum_n\vert c_{mn}\vert$ 다. 모든 $s$ 에서 $t_m$ 이 수렴하므로 $m$ 마다의 값이 유계이고, 균등유계성 원리에 따라 노름도 유계다.

## Stolz–Cesàro 정리의 유도

$(b_n)$ 이 양수에서 시작해 순증가하고 $b_n\to\infty$ 이며 $a_0=b_0=0$ 이라 한다. $d_k$ 를 다음과 같이 두면 $a_n/b_n$ 은 $d_k$ 의 가중평균이다.

$$
d_k=\frac{a_k-a_{k-1}}{b_k-b_{k-1}},\qquad \frac{a_n}{b_n}=\sum_{k=1}^{n}\frac{b_k-b_{k-1}}{b_n}\thinspace d_k
$$

가중치는 양수이고 합이 $1$ 이므로 (가)와 (다)를 만족한다. $k$ 를 고정하면 $b_n\to\infty$ 이므로 가중치가 $0$ 으로 가서 (나)를 만족한다. 그러므로 $d_k\to L$ 이면 $a_n/b_n\to L$ 이다. 이것이 Stolz–Cesàro 정리의 $L$ 이 실수인 경우다.

## 음이 아닌 행렬

모든 $c_{mn}$ 이 $0$ 이상이면 (가)는 (다)에서 나온다. 행의 절댓값 합이 행의 합과 같고, 행의 합이 $1$ 로 가는 수열은 유계이기 때문이다. 그래서 음이 아닌 행렬은 (나)와 (다)만 확인하면 정칙이다.

# 활용

- [Fejér 핵](fejer-kernel.md)의 Cesàro 평균. [Fourier 급수](fourier-series.md)의 부분합에 Cesàro 평균을 취한 값이 Fejér 핵과의 합성곱이다. Cesàro 평균이 정칙이므로 부분합이 수렴하는 점에서는 Cesàro 평균도 같은 값으로 간다.
- [Tauber 정리](tauberian-theorems.md)의 출발점. 정칙인 합산법은 수렴하는 급수에 원래 합을 준다. Tauber 정리는 그 역, 곧 합산법의 값이 있을 때 항에 조건을 더해 급수 자체의 수렴을 얻는 쪽이다.
- 발산 급수의 합. $1-1+1-1+\cdots$ 의 부분합 $1,0,1,0,\dots$ 에 Cesàro 평균을 쓰면 $1/2$ 이다. 정칙성 덕분에 수렴하는 급수에서는 이 값이 원래 합과 같다.

[^1]: O. Toeplitz, "Über allgemeine lineare Mittelbildungen", Prace Matematyczno-Fizyczne 22 (1911), 113–119. L. L. Silverman, "On the definition of the sum of a divergent series", University of Missouri Studies, Mathematics Series 1 (1913). 교과서 서술은 G. H. Hardy, *Divergent Series*, Oxford, 1949, 3.2절.

# 연관 문서

## 선수지식

- [Stolz–Cesàro 정리](stolz-cesaro-theorem.md)

## 더 알아보기

- [Kronecker 보조정리](kronecker-lemma.md)
- [Euler 변환](euler-transform.md)

#analysis #functional_analysis
