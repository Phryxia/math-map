# Wolff 의 머리빗 논법

# 개요

**Wolff 의 머리빗 논법(Wolff's hairbrush argument)** 은 방향이 모두 다른 가는 관들의 합집합이 너무 작을 수 없음을 보이는 셈 논법이다. 관 하나를 줄기로 정하고 그 관과 만나는 관을 모두 모으면, 모은 관들은 줄기를 품은 서로 다른 평면에 나뉘어 놓이고 한 평면 안에서는 거의 겹치지 않는다[^2]. 이 관찰로 $\mathbb R^n$ 의 Besicovitch 집합의 차원이 $(n+2)/2$ 이상임을 얻는다[^2].

[Kakeya 바늘 문제](kakeya-needle-problem.md)의 Besicovitch 집합은 모든 방향의 단위 선분을 품지만 측도가 $0$ 일 수 있다. 이 집합의 차원이 $n$ 이라는 것이 Kakeya 추측이고, [Kakeya 극대함수](kakeya-maximal-function.md)의 부등식이 그것을 함의한다. 한 점을 지나는 관들만 보는 덤불 논법(bush argument)은 차원 $(n+1)/2$ 에서 멈춘다[^3]. 머리빗 논법은 관이 한 점이 아니라 한 관을 따라 모일 때를 세어 하한을 $1/2$ 올린다.

# 직관

직선 둘이 한 점 $P$ 에서 만난다고 하자. 두 직선과 모두 만나되 $P$ 가 아닌 곳에서 만나는 셋째 직선은 두 직선이 펼치는 평면 안에 놓인다[^8]. 덤불 논법은 한 점을 지나는 직선들이 그 점을 떠나면 서로 떨어진다는 것만 쓴다. 머리빗 논법은 한 직선과 만나는 직선들이 그 직선을 품은 평면 하나씩에 놓인다는 것을 더 쓴다.

줄기 $\ell$ 과 만나는 직선 하나를 고르면 그 직선과 $\ell$ 이 평면 하나를 정한다. $\ell$ 을 품은 평면은 $\ell$ 을 축으로 돌아가는 책장처럼 늘어서고, 서로 다른 두 책장은 $\ell$ 밖에서는 만나지 않는다. 그래서 $\ell$ 과 만나는 직선들은 책장별로 나뉘고, 책장이 다르면 $\ell$ 밖에서 서로 떨어진다. 한 책장 안에서는 평면 기하만 남는다. 평면에서 방향이 다른 두 직선은 한 점에서만 만나므로, 한 책장 안의 직선들도 많이 겹치지 못한다.

[유한체 Kakeya 집합](finite-field-kakeya-sets.md)에서 이 그림을 그대로 셀 수 있다. 유한체 $\mathbb F\_q$ 위의 $3$ 차원 공간에서 직선 $l$ 을 줄기로 고르면, 공간은 $l$ 과 $l$ 을 품은 평면들에서 $l$ 을 뺀 부분으로 서로소하게 나뉜다[^4]. 평면 하나에서 두 직선은 많아야 한 점에서 만나므로, 평면마다 그 평면에 놓인 털이 점을 넉넉히 내놓는다[^4].

# 정의

## 관의 모음

$0\lt\delta\lt 1$ 이라 하자. $\Omega\subseteq S^{n-1}$ 를 서로 거리가 $\delta$ 이상인 방향의 극대 집합으로 고르면 원소 수 $\char35{}\Omega$ 는 대략 $\delta^{1-n}$ 이다[^2]. 방향 $\omega\in\Omega$ 마다 그 방향의 길이 $1$, 폭 $\delta$ 인 관 $T\_\omega$ 를 하나씩 놓고, 그 합집합을 $E$ 라 한다[^2]. Besicovitch 집합을 폭 $\delta$ 로 두껍게 하면 이런 $E$ 가 나온다.

관 하나의 부피는 대략 $\delta^{n-1}$ 이므로 관의 부피를 모두 더하면 대략 $1$ 이다. $E$ 의 부피가 $1$ 보다 훨씬 작다는 것은 관들이 많이 겹친다는 뜻이다.

## 머리빗

관 $T\_{\omega\_0}$ 하나를 고를 때, $T\_{\omega\_0}$ 와 만나는 관 전체를 줄기(stem) $T\_{\omega\_0}$ 의 **머리빗(hairbrush)** 이라 한다[^2].

평면 $\mathbb R^2$ 에서 $x$ 축 위의 단위 선분을 두껍게 한 관을 줄기로 두면, 그 관을 가로지르는 비스듬한 관들이 머리빗이다. 줄기와 각 $\theta$ 를 이루는 관은 줄기와 지름 $\delta/\theta$ 정도의 조각에서 겹친다[^3]. $\mathbb R^3$ 에서는 줄기를 축으로 하는 평면이 한 바퀴 돌며 늘어서고, 머리빗의 관은 그 가운데 하나에 거의 놓인다[^2].

# 성질

## 차원 (n+2)/2 의 어림 계산

다음은 Katz 와 Tao 가 서베이에 적은 어림 계산이다[^2]. 기호 $A\gtrsim B$ 는 $\delta$ 에 무관한 상수 $c\gt 0$ 로 $A\ge cB$ 라는 뜻이다.

관의 부피를 모두 더하면 대략 $1$ 이므로, $E$ 의 점은 평균 $\vert E\vert^{-1}$ 개 정도의 관에 든다. 줄기를 반지름 $\delta$ 인 공 $\delta^{-1}$ 개 정도로 나누면 공마다 $\vert E\vert^{-1}$ 개 정도의 관이 지나간다. 그러므로 머리빗은 대략 $\delta^{-1}\vert E\vert^{-1}$ 개의 관으로 되어 있다고 기대한다[^2].

머리빗의 관은 줄기를 품은 $2$ 차원 평면 가운데 하나에 거의 놓이고, 그 평면들은 대부분 서로 다르다[^2]. 그래서 머리빗을 평면별 부분 모음으로 나누고, 각 평면 안에서 Kakeya 극대함수의 평면 Córdoba 정리와 같은 $2$ 차원 추정을 쓴다. 방향이 떨어진 관들은 평면 안에서 거의 서로소하다. 이것을 모두 더하면 머리빗의 부피가 다음 이상이다[^2].

$$
\delta^{n-1}\cdot\delta^{-1}\vert E\vert^{-1}=\delta^{n-2}\vert E\vert^{-1}
$$

머리빗은 $E$ 에 들어 있으므로 $\vert E\vert\gtrsim\delta^{n-2}\vert E\vert^{-1}$ 이고, 양변에 $\vert E\vert$ 를 곱하면 $\vert E\vert^2\gtrsim\delta^{n-2}$, 곧 $\vert E\vert\gtrsim\delta^{(n-2)/2}$ 이다[^2].

$E$ 를 반지름 $\delta$ 인 공 $N$ 개로 덮으면 $\vert E\vert$ 는 대략 $N\delta^n$ 이하이므로 다음이 나온다.

$$
N\gtrsim\delta^{(n-2)/2-n}=\delta^{-(n+2)/2}
$$

덮는 공의 수가 $\delta^{-d}$ 처럼 자라면 차원이 $d$ 이므로, 이 계산이 차원 $(n+2)/2$ 를 준다.

## 덤불 논법과의 비교

덤불 논법은 $E$ 의 한 점을 지나는 관들을 모은다[^3]. 그 점에서 떨어진 곳에서는 관들이 서로소하므로 덤불의 부피가 관의 개수에 비례한다[^3]. 위와 같은 어림으로 한 점을 지나는 관은 $\vert E\vert^{-1}$ 개 정도이고, 그 관들의 서로소한 부분의 부피가 $\vert E\vert^{-1}\delta^{n-1}$ 정도다. 그러므로 $\vert E\vert\gtrsim\vert E\vert^{-1}\delta^{n-1}$, 곧 $\vert E\vert\gtrsim\delta^{(n-1)/2}$ 이고, 차원 하한은 $(n+1)/2$ 다[^3].

두 논법의 차이는 모으는 관의 수에 있다. 덤불은 한 점을 지나는 관만 모으고, 머리빗은 줄기를 따라 놓인 공 $\delta^{-1}$ 개를 지나는 관을 모두 모은다. 관이 $\delta^{-1}$ 배 많아지는 대신 서로소성은 평면별로만 성립하고, 그 손실을 따져도 지수가 $1/2$ 오른다.

## 극대함수 부등식

Wolff 는 이 셈을 극대함수의 부등식으로 바꿔, $\mathbb R^n$ 에서 차원 $(n+2)/2$ 에 해당하는 Kakeya 극대함수 추정을 증명했다[^1][^7]. 극대함수판의 증명은 관의 지시함수 합을 쌍선형으로 펼치고, 관 사이의 각도와 겹침 수를 이진 눈금으로 나눈 뒤 머리빗의 관 수를 센다[^3].

## 유한체판

유한체에서 같은 문제를 처음 낸 것이 Wolff 이고, 그의 하한은 $\mathbb F\_q^n$ 의 Kakeya 집합의 크기가 $C\_n q^{(n+2)/2}$ 이상이라는 것이었다[^5]. $\mathbb F\_q^3$ 에서는 직관 절처럼 줄기 $l$ 을 품은 평면으로 공간을 나누어 다음을 얻는다[^4].

- 점마다 지나는 직선의 수로 직선 쌍과 교점을 센 뒤 Cauchy–Schwarz 부등식을 쓰면, 만나는 직선 쌍이 많다.
- 그래서 다른 직선과 많이 만나는 줄기 $l$ 이 있다.
- $l$ 을 품은 평면마다, 그 평면 안에서 $l$ 과 만나는 직선들은 서로 많아야 한 점에서 만나므로 점을 많이 내놓는다.
- 평면들이 $l$ 밖에서 서로소하므로 점을 모두 더하면 $X$ 가 Kakeya 집합이고 $L$ 이 그 직선 모음일 때 $\vert X\vert\gtrsim q^{3/2}\vert L\vert^{1/2}$ 이다.

거의 같은 논법이 $\mathbb F\_q^n$ 에서 $q^{(n+2)/2}$ 하한을 준다[^4]. 뒤에 Dvir 가 다항식 방법으로 $C\_n q^n$ 하한을 증명해 유한체판은 풀렸다[^5].

# 활용

- $\mathbb R^3$ 의 개선. Katz 와 Tao 는 기하 논법만으로 $(n+2)/2$ 를 넘기 어렵고 $n=3$ 에서 특히 그렇다고 적었다[^2]. Katz, Łaba, Tao 는 $\mathbb R^3$ 의 Besicovitch 집합의 상 Minkowski 차원이 $5/2+\varepsilon$ 보다 크다는 것을 증명했고, 그 과정에서 집합이 가질 구조로 끈적임(stickiness), 평면성(planiness), 알갱이성(graininess)을 밝혔다[^6].
- $\mathbb R^3$ 의 해결. Wang 과 Zahl 은 $\mathbb R^3$ 의 모든 Kakeya 집합의 Minkowski 차원과 [Hausdorff 차원](hausdorff-dimension.md)이 $3$ 임을 증명했다[^7].
- 평면 솔(planebrush). 머리빗의 줄기를 관 대신 평면으로 바꾼 확장으로, 직선이 평면에 많이 모이는 $\mathbb F\_q^4$ 의 Kakeya 집합의 크기 하한을 얻는다[^4].

[^1]: T. Wolff, "An improved bound for Kakeya type maximal functions", *Revista Matemática Iberoamericana* 11 (1995), no. 3, 651–674, DOI 10.4171/RMI/188.
[^2]: N. Katz, T. Tao, "Recent progress on the Kakeya conjecture", arXiv:math/0010069, 2 절.
[^3]: P. Mattila, *Topics in Geometric Fourier Analysis*, Helsinki 대학 강의노트(2012), 9.1–9.2 절, https://wiki.helsinki.fi/xwiki/bin/download/mathstatKurssit/Kev%C3%A4t%202012/Topics%20in%20geometric%20Fourier%20analysis%2C%20spring%202012/WebHome/gfa.pdf
[^4]: I. Łaba, M. Rai Choudhuri, J. Zahl, "A bound for plany Kakeya sets in F_q^4 using the planebrush method", arXiv:2507.09605, 명제 2.3′ 과 그 뒤 설명.
[^5]: Z. Dvir, "On the size of Kakeya sets in finite fields", arXiv:0803.2336, DOI 10.1090/S0894-0347-08-00607-3, 서론.
[^6]: N. Katz, I. Łaba, T. Tao, "An improved bound on the Minkowski dimension of Besicovitch sets in R³", *Annals of Mathematics* 152 (2000), no. 2, 383–446, DOI 10.2307/2661389.
[^7]: H. Wang, J. Zahl, "Volume estimates for unions of convex sets, and the Kakeya set conjecture in three dimensions", arXiv:2502.17655. J. Zahl, "A Survey of the Kakeya conjecture, 2000-2025", arXiv:2512.09397 은 Wolff 의 결과를 차원 (n+2)/2 의 극대함수 추정으로 적는다.
[^8]: T. Tao, "Rotating needles in space", arXiv:2608.22209.

# 연관 문서

## 선수지식

- [Kakeya 극대함수](kakeya-maximal-function.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #measure_theory #combinatorics
