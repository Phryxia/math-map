# Bowen 공식

# 개요

**Bowen 공식(Bowen's formula)** 은 사상을 되풀이해 적용해도 정해진 영역을 벗어나지 않는 점들의 집합의 [Hausdorff 차원](hausdorff-dimension.md)을, 사상이 거리를 늘리는 비율로 계산하는 공식이다. $f(z)=z^2$ 의 [Julia 집합](julia-set.md)은 단위원이고 차원이 $1$ 인데, $f(z)=z^2+c$ 로 $c$ 를 조금 바꾸면 Julia 집합이 울퉁불퉁한 닫힌곡선이 되고 그 차원을 덮개로 직접 재기 어렵다. Bowen 공식은 주기점마다 도함수의 크기를 거듭제곱해 더한 값의 증가율을 지수 $s$ 의 함수로 놓고, 그 함수가 $0$ 이 되는 $s$ 를 차원으로 준다.

# 직관

[Cantor 집합](cantor-set.md)을 사상으로 얻는다. $\lbrack 0,1/3\rbrack$ 위에서는 $T(x)=3x$, $\lbrack 2/3,1\rbrack$ 위에서는 $T(x)=3x-2$ 로 두면, 두 구간이 각각 $\lbrack 0,1\rbrack$ 전체로 늘어난다. $T$ 를 몇 번 적용해도 두 구간 밖으로 나가지 않는 점이 Cantor 집합의 점이다. $n$ 번 적용해도 나가지 않는 점은 길이 $3^{-n}$ 인 구간 $2^n$ 개를 이룬다.

이 구간 하나하나가 $T^n$ 에 의해 $\lbrack 0,1\rbrack$ 로 늘어나므로, 구간마다 $T^n(x)=x$ 인 점이 하나씩 있다. 그 점에서 $(T^n)'(x)=3^n$ 이고 구간의 길이는 $1/\lvert(T^n)'(x)\rvert$ 다. 이 구간들로 Cantor 집합을 덮을 때 지름의 $s$ 제곱을 더한 합은 다음 값이다.

$$
\sum\lvert(T^n)'(x)\rvert^{-s}=2^n\cdot 3^{-ns}=e^{n(\log 2-s\log 3)}
$$

합은 $T^n(x)=x$ 인 점 $x$ 전체에 걸친다. $n$ 이 커질 때 이 합은 $\log 2-s\log 3$ 이 양수이면 발산하고 음수이면 $0$ 으로 간다. 지수의 증가율 $\log 2-s\log 3$ 이 $0$ 이 되는 $s=\log 2/\log 3$ 이 Cantor 집합의 차원이다.

두 조각의 기울기가 다르거나 사상이 곡선이면 구간의 길이가 제각각이다. 그래도 구간 길이와 그 구간 안 주기점이 주는 도함수 크기의 역수는 상수배 안에서 같으므로, 같은 합의 증가율을 $s$ 의 함수로 보고 그 영점을 찾는다.

# 정의

## 확대 반발 집합

$U\subseteq\mathbb C$ 가 열린집합이고 $f:U\to\mathbb C$ 가 정칙함수라 하자. 콤팩트 집합 $J\subseteq U$ 가 다음 세 조건을 만족하면 **확대 반발 집합(expanding repeller)** 이라 한다.

- $f(J)=J$ 이고, $J$ 의 근방 $V$ 가 있어 $J$ 는 $f$ 를 몇 번 적용해도 $V$ 를 벗어나지 않는 점 전체다.
- 상수 $C\gt 0$, $\lambda\gt 1$ 이 있어 모든 $z\in J$ 와 $n$ 에 대해 $\lvert(f^n)'(z)\rvert\ge C\lambda^n$ 이다.
- $J$ 위에서 $f$ 는 위상적으로 섞는다(topologically mixing). 곧 $J$ 의 공집합이 아닌 열린 부분집합 $A$, $B$ 마다 충분히 큰 모든 $n$ 에서 $f^n(A)$ 가 $B$ 와 만난다.

실직선의 구간 위에서 도함수가 Hölder 연속인 사상에도 같은 정의를 쓴다. 직관 절의 $T$ 와 Cantor 집합이 그 예이고 $\lambda=3$ 이다. $c=0$ 일 때 $f(z)=z^2$ 와 단위원도 예이고 $\lambda=2$ 다.

## 압력

확대 반발 집합 위의 연속함수 $\varphi$ 에 대해, 점 $x$ 에서 $\varphi$ 를 궤도 $x,f(x),\dots,f^{n-1}(x)$ 를 따라 더한 값을 $S_n\varphi(x)$ 라 하자. $\varphi$ 의 **압력(pressure)** 은 다음 극한이다.

$$
P(\varphi)=\lim\frac1n\log\sum\exp\bigl(S_n\varphi(x)\bigr)
$$

극한은 $n\to\infty$ 이고, 합은 $J$ 안에서 $f^n(x)=x$ 인 점 $x$ 전체에 걸친다. $\varphi$ 가 Hölder 연속이면 이 극한이 있다[^3]. [연쇄법칙](chain-rule.md)으로 $\varphi=\log\lvert f'\rvert$ 이면 $S_n\varphi(x)=\log\lvert(f^n)'(x)\rvert$ 다. 그래서 $\varphi_s=-s\log\lvert f'\rvert$ 에 대해서는 다음 식이 된다.

$$
P(\varphi_s)=\lim\frac1n\log\sum\lvert(f^n)'(x)\rvert^{-s}
$$

극한과 합의 범위는 앞과 같다. 직관 절의 $T$ 에서는 $P(\varphi_s)=\log 2-s\log 3$ 이다.

# 성질

## Bowen 공식

Bowen 공식에 따르면, 확대 반발 집합 $J$ 에서 함수 $s\mapsto P(\varphi_s)$ 는 영점 $s_0$ 을 꼭 하나 가지고 다음 등식이 성립한다[^1][^2].

$$
\dim_H J=s_0
$$

$s_0$ 차원 Hausdorff 측도 $\mathcal H^{s_0}(J)$ 는 유한한 양수다. Bowen 이 $z^2+c$ 꼴 사상의 Julia 집합에서 증명했고, Ruelle 가 일반 확대 반발 집합으로 넓혔다.

증명은 $J$ 를 작은 조각으로 나누는 데서 시작한다. $n$ 번 적용해 $V$ 를 벗어나지 않는 점들은 $f^n$ 이 $V$ 위로 등각으로 펴는 작은 조각들로 나뉜다. 등각성과 Hölder 조건에서 조각의 지름은 그 안 주기점의 $\lvert(f^n)'\rvert^{-1}$ 과 $n$ 에 무관한 상수배 안에서 같다(유계 왜곡, bounded distortion). 그래서 $s\gt s_0$ 이면 이 조각들이 지름의 $s$ 제곱 합이 $0$ 으로 가는 덮개다. $s=s_0$ 에서는 $\varphi_{s_0}$ 의 Gibbs 측도가 조각마다 지름의 $s_0$ 제곱에 비례하는 질량을 주므로, Hausdorff 차원 문서의 질량 분포 원리(mass distribution principle)가 하한을 준다.

## 압력 함수의 꼴

- $J$ 위에 있는 $f^n$ 의 고정점 수를 $N_n$ 이라 하면 $P(\varphi_0)$ 는 $\log N_n$ 을 $n$ 으로 나눈 값의 극한이다. $J$ 가 $\lvert c\rvert$ 가 작은 $z^2+c$ 의 Julia 집합이면 $f^n$ 의 고정점 $2^n$ 개 가운데 끌어당기는 고정점 하나를 뺀 $2^n-1$ 개가 $J$ 위에 있으므로 $P(\varphi_0)=\log 2$ 다.
- $s\lt t$ 이면 $P(\varphi_t)\le P(\varphi_s)-(t-s)\log\lambda$ 다. 그래서 압력 함수는 순감소하고 영점이 하나뿐이다.
- 두 성질에서 $\dim_H J\le P(\varphi_0)/\log\lambda$ 가 나온다. $z^2$ 와 단위원은 $P(\varphi_0)=\log 2$, $\lambda=2$ 로 등호가 성립한다.

## 반복함수계의 경우

[반복함수계](iterated-function-systems.md)의 사상 $f_1,\dots,f_m$ 이 비율 $r_1,\dots,r_m$ 인 닮음사상이고 상이 서로 떨어져 있으면, 상 $f_i(K)$ 위에서 $f_i^{-1}$ 로 정의한 사상 $T$ 가 끌개 $K$ 를 확대 반발 집합으로 만든다. $T^n$ 의 고정점은 길이 $n$ 의 첨자열마다 하나씩 있고, 첨자열 $i_1\cdots i_n$ 의 고정점에서 $\lvert(T^n)'\rvert=(r_{i_1}\cdots r_{i_n})^{-1}$ 이다. 그래서 다음 식이 나온다.

$$
P(\varphi_s)=\log\sum r_i^s
$$

합은 $i=1$ 부터 $m$ 까지 걸친다. 이 값이 $0$ 이 되는 조건이 반복함수계 문서의 Moran 방정식이다.

## Ruelle 공식

$\lvert c\rvert$ 가 작으면 $z^2+c$ 의 Julia 집합 $J_c$ 는 확대 반발 집합이고, 차원은 $c$ 에 대해 실해석적이며 다음 전개를 갖는다[^2].

$$
\dim_H J_c=1+\frac{\lvert c\rvert^2}{4\log 2}+O(\lvert c\rvert^3)
$$

$c\ne 0$ 이면 차원이 $1$ 보다 크므로 $J_c$ 는 매끄러운 곡선이 아니다.

# 활용

- Julia 집합의 차원. [Mandelbrot 집합](mandelbrot-set.md)의 쌍곡 성분에 든 $c$ 에서 $J_c$ 는 확대 반발 집합이고, Bowen 공식이 차원을 주기점의 승수로 적는다. 같은 성분 안에서 차원은 $c$ 에 대해 실해석적이다[^2].
- 연분수 Cantor 집합의 차원. 부분몫이 $1$ 과 $2$ 뿐인 [연분수](continued-fractions.md) 전개를 갖는 수 전체 $E_2$ 는 [Gauss 사상](gauss-map.md) $x\mapsto 1/x-\lfloor 1/x\rfloor$ 의 반발 집합이다. 주기점이 이차 무리수이고 그 승수가 정확히 계산되므로, 압력 함수의 영점을 주기점으로 근사해 $\dim_H E_2\approx 0.531$ 을 소수 여러 자리까지 계산한다[^4].
- 비선형 Cantor 집합. 직관 절의 $T$ 를 구간마다 기울기가 변하는 확대 사상으로 바꾼 집합의 차원이 같은 방식으로 정해진다. 이런 집합은 반복함수계의 끌개이지만 닮음사상이 아니어서 Moran 방정식을 쓸 수 없다.

[^1]: Rufus Bowen, "Hausdorff dimension of quasi-circles", *Publications Mathématiques de l'IHÉS* 50 (1979), 11–25.

[^2]: David Ruelle, "Repellers for real analytic maps", *Ergodic Theory and Dynamical Systems* 2 (1982), 99–107.

[^3]: Kenneth Falconer, *Techniques in Fractal Geometry*, Wiley, 1997, 4장과 5장 (압력, Gibbs 측도, 반발 집합의 차원).

[^4]: Oliver Jenkinson, Mark Pollicott, "Computing the dimension of dynamically defined sets: E₂ and bounded continued fractions", *Ergodic Theory and Dynamical Systems* 21 (2001), 1429–1445.

# 연관 문서

## 선수지식

- [Hausdorff 차원](hausdorff-dimension.md)
- [Julia 집합](julia-set.md)
- [위상 압력](topological-pressure.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complex_analysis #measure_theory #analysis
