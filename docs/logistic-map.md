# 로지스틱 사상

# 개요

**로지스틱 사상(logistic map)** 은 구간 $\lbrack 0,1\rbrack$ 의 수 $x$ 를 $rx(1-x)$ 로 보내는 함수이고, 이것을 되풀이해 적용한 수열을 함께 다룬다. 어느 연못의 물고기 수를 연못이 버틸 수 있는 최대치에 대한 비율 $x\_n$ 으로 적을 때, 이듬해 비율을 $x\_{n+1}=rx\_n(1-x\_n)$ 으로 두면 이 꼴이 된다. 같은 식인데도 번식률 $r$ 이 $2.8$ 이면 물고기 수가 한 값에 머물고, $3.3$ 이면 두 값을 오가고, $3.9$ 이면 해마다 들쭉날쭉한다.

수열이 한 값에 머무는지는 그 값에서 구한 $rx(1-x)$ 의 미분계수로 판정한다. 같은 판정을 $r$ 마다 되풀이하면 머무는 값이 둘, 넷, 여덟으로 갈라지는 자리와 그 끝에서 수열이 규칙 없이 움직이는 범위가 계산된다.

# 직관

물고기 비율이 $x$ 이면 새끼 수는 $x$ 에 비례하고, 먹이가 모자라 죽는 비율은 빈자리 $1-x$ 가 줄수록 커진다. 둘을 곱한 $rx(1-x)$ 가 이듬해 비율이다. 처음 비율을 $x\_0=0.2$ 로 두고 네 가지 $r$ 에서 서른 해를 계산하면 아래 그림이 나온다.

![r 이 2.8, 3.3, 3.5, 3.9 일 때 x₀ = 0.2 에서 시작한 수열 xₙ 서른 항](figures/logistic-map-orbits.svg)

왼쪽 위 $r=2.8$ 에서는 수열이 위아래로 흔들리며 $0.643$ 근처로 모인다. 이 값은 $x=2.8x(1-x)$ 의 해 $1-1/2.8$ 이고, 한 번 도달하면 이듬해에도 같은 값이 나온다.

$r=3.3$ 에서도 $1-1/3.3\approx 0.697$ 에서는 $x$ 가 그대로 남는다. 그런데 그림의 수열은 이 값으로 모이지 않고 $0.479$ 와 $0.824$ 를 번갈아 간다. $0.697$ 에서 $0.01$ 떨어진 점에서 출발하면 한 해 뒤에는 그 차이가 약 $1.3$ 배로 커지고 부호가 바뀐다. 차이가 커지므로 수열은 이 값에서 멀어진다.

차이에 곱해지는 배율은 $g(x)=3.3x(1-x)$ 의 미분계수 $g'(x)=3.3(1-2x)$ 다. $x=0.697$ 에서 $g'=-1.3$ 이고, $r=2.8$ 의 $0.643$ 에서는 같은 계산이 $-0.8$ 을 준다. 배율의 절댓값이 $1$ 보다 작으면 차이가 줄어 수열이 그 값으로 모이고, $1$ 보다 크면 수열이 그 값을 떠난다.

# 정의

## 로지스틱 사상족

$0\le r\le 4$ 에 대해 다음 함수를 $r$ 을 매개변수로 하는 로지스틱 사상이라 한다.

$$
f\_r(x)=rx(1-x),\qquad x\in\lbrack 0,1\rbrack
$$

$f\_r$ 의 최댓값은 $x=1/2$ 에서의 $r/4$ 이므로 $r\le 4$ 이면 $f\_r$ 은 $\lbrack 0,1\rbrack$ 을 자기 자신으로 보낸다. $x\_0$ 에서 시작해 $x\_{n+1}=f\_r(x\_n)$ 으로 만든 수열 $x\_0,x\_1,x\_2,\dots$ 를 $x\_0$ 의 **궤도(orbit)** 라 한다. 직관 절의 그림은 $x\_0=0.2$ 의 궤도 네 개다.

## 고정점과 주기점

$f\_r(p)=p$ 인 점 $p$ 를 **고정점(fixed point)** 이라 한다. [Sharkovskii 정리](sharkovskii-theorem.md)의 말로는 주기 $1$ 의 점이다. $rp(1-p)=p$ 를 풀면 고정점은 다음 둘이다.

$$
p=0,\qquad p\_r=1-\frac 1r\quad(r\gt 1)
$$

$f\_r$ 을 $n$ 번 합성한 $f\_r^n$ 에 대해 $f\_r^n(x)=x$ 이고 더 작은 $k$ 에서는 $f\_r^k(x)\ne x$ 이면 $x$ 를 주기 $n$ 의 점이라 하고, 궤도 $x,f\_r(x),\dots,f\_r^{n-1}(x)$ 를 주기 $n$ 의 궤도라 한다. $r=3.3$ 의 $\lbrace 0.479,0.824\rbrace$ 가 주기 $2$ 의 궤도다.

## 끌어당기는 궤도

주기 $n$ 의 궤도의 **승수(multiplier)** 는 다음 값이다.

$$
\lambda=(f\_r^n)'(x)=f\_r'(x)\thinspace f\_r'(f\_r(x))\cdots f\_r'(f\_r^{n-1}(x))
$$

둘째 등식은 [연쇄법칙](chain-rule.md)이다. $\vert\lambda\vert\lt 1$ 이면 궤도를 **끌어당긴다(attracting)** 고 하고, $\vert\lambda\vert\gt 1$ 이면 **밀어낸다(repelling)** 고 한다. 직관 절에서 $r=2.8$ 의 $p\_r$ 은 $\lambda=-0.8$ 이라 끌어당기고, $r=3.3$ 의 $p\_r$ 은 $\lambda=-1.3$ 이라 밀어낸다.

# 성질

## 끌어당기는 고정점

$\vert f'(p)\vert\lt 1$ 인 고정점 $p$ 의 근방에서 시작한 궤도는 $p$ 로 수렴한다. $f'$ 이 연속이므로 $p$ 의 어느 구간 $J$ 에서 $\vert f'\vert\le c\lt 1$ 이다. $x\in J$ 이면 [평균값 정리](mean-value-theorem.md)로 $\vert f(x)-p\vert=\vert f'(\xi)\vert\thinspace\vert x-p\vert\le c\vert x-p\vert$ 인 $\xi$ 가 $x$ 와 $p$ 사이에 있으므로, $n$ 해 뒤의 차이는 $c^n\vert x-p\vert$ 이하다.

$f\_r'(x)=r(1-2x)$ 이므로 $f\_r'(0)=r$, $f\_r'(p\_r)=2-r$ 이다. 따라서 $0\le r\lt 1$ 이면 $0$ 이 끌어당기고, $1\lt r\lt 3$ 이면 $0$ 은 밀어내고 $p\_r$ 이 끌어당긴다. $r$ 이 $3$ 을 지나면 $f\_r'(p\_r)$ 이 $-1$ 을 지나 $p\_r$ 도 밀어낸다.

## 주기 배가

$r\gt 3$ 이면 주기 $2$ 의 궤도가 생긴다. $f\_r^2(x)=x$ 에서 고정점 둘을 나눠 내면 다음 이차방정식이 남는다.

$$
r^2x^2-r(r+1)x+(r+1)=0
$$

근은 다음과 같다.

$$
x\_\pm=\frac{(r+1)\pm\sqrt{(r+1)(r-3)}}{2r}
$$

두 근의 합 $(r+1)/r$ 과 곱 $(r+1)/r^2$ 로 승수를 계산하면 다음이 나온다.

$$
\lambda=r^2(1-2x\_+)(1-2x\_-)=-r^2+2r+4
$$

$\vert\lambda\vert\lt 1$ 은 $3\lt r\lt 1+\sqrt 6\approx 3.449$ 와 동치다. $r=3$ 에서 끌어당기던 고정점이 밀어내는 고정점과 끌어당기는 주기 $2$ 의 궤도로 갈라지고, $r=1+\sqrt 6$ 에서 주기 $2$ 의 궤도가 같은 방식으로 주기 $4$ 의 궤도를 낳는다. 이것을 **주기 배가(period doubling)** 라 한다. $r=3.5$ 의 그림은 주기 $4$ 의 궤도 $0.383,0.827,0.501,0.875$ 로 모인다.

## Feigenbaum 상수

주기 $2^n$ 의 끌어당기는 궤도가 생기는 값을 $r\_n$ 이라 하면 $r\_1=3$, $r\_2=1+\sqrt 6\approx 3.4495$, $r\_3\approx 3.5441$, $r\_4\approx 3.5644$ 이고, $r\_n$ 은 $r\_\infty\approx 3.5699$ 로 수렴한다. 이웃한 간격의 비는 다음 상수로 수렴한다.

$$
\delta=\lim\_{n\to\infty}\frac{r\_n-r\_{n-1}}{r\_{n+1}-r\_n}\approx 4.6692
$$

이 값을 **Feigenbaum 상수(Feigenbaum constant)** 라 한다. 꼭짓점 하나에서 이차함수처럼 휘는 구간 사상족이면 $x\mapsto r\sin(\pi x)$ 에서도 같은 $\delta$ 가 나온다. M. Feigenbaum 이 수치 계산으로 찾았고[^1], O. Lanford 가 컴퓨터를 쓴 증명으로 보였다[^2].

아래 그림은 분기 그림(bifurcation diagram)이다. 가로축의 $r$ 마다 $x\_0=0.2$ 에서 600 해를 버린 뒤 다음 200 해의 값을 찍은 것이다. $r=3$ 과 $r\approx 3.449$ 에서 가지가 둘로 갈라지고, $r\_\infty$ 뒤로는 점이 띠를 이룬다.

![가로축 r 이 2.8 에서 4 까지, 세로축은 오래 되풀이한 뒤의 xₙ 값. r = 3 과 3.45 근처에서 갈라지고 3.57 뒤로 띠가 된다](figures/logistic-map-bifurcation.svg)

## 주기 3 의 창

그림의 $r\approx 3.83$ 에는 점이 세 값에만 찍힌 빈 띠가 있다. $r=1+\sqrt 8\approx 3.8284$ 에서 주기 $3$ 의 궤도가 생기고, 그 바로 위의 짧은 $r$ 구간에서 이 궤도가 끌어당긴다. Sharkovskii 정리에 따라 이 $r$ 부터는 $f\_r$ 이 모든 주기의 점을 갖지만, 그림에 보이는 것은 끌어당기는 주기 $3$ 의 궤도뿐이다.

## Singer 정리

**Singer 정리(Singer's theorem)** 에 따르면 $f\_r$ 은 끌어당기는 주기 궤도를 많아야 하나 가지며, 그런 궤도가 있으면 꼭짓점 $1/2$ 의 궤도가 그리로 수렴한다. D. Singer 가 Schwarz 도함수(Schwarzian derivative) $f'''/f'-\tfrac 32(f''/f')^2$ 가 음인 구간 사상에 대해 증명했고[^3], $f\_r$ 은 $f\_r'''=0$ 이라 이 값이 $-\tfrac 32(f\_r''/f\_r')^2\lt 0$ 이다. 그래서 분기 그림을 $x\_0=1/2$ 하나의 궤도로 그려도 끌어당기는 궤도를 놓치지 않는다.

## r = 4 와 텐트 사상

**텐트 사상(tent map)** $T$ 는 $\theta\le 1/2$ 에서 $2\theta$, $\theta\gt 1/2$ 에서 $2-2\theta$ 인 $\lbrack 0,1\rbrack$ 위의 함수다. $h(\theta)=\sin^2(\pi\theta/2)$ 로 두면 $h$ 는 $\lbrack 0,1\rbrack$ 에서 $\lbrack 0,1\rbrack$ 로 가는 증가하는 연속 전단사이고, 배각 공식 $4\sin^2 a\cos^2 a=\sin^2 2a$ 로 다음이 나온다.

$$
f\_4\circ h=h\circ T
$$

이런 $h$ 가 있으면 두 사상이 **위상적 켤레(topologically conjugate)** 라 한다. $f\_4$ 의 궤도는 $h$ 를 거쳐 $T$ 의 궤도와 하나씩 대응하므로 $T$ 에서 계산한 것이 $f\_4$ 로 옮겨진다.

- 주기점의 개수. $T^n$ 은 기울기가 $\pm 2^n$ 인 선분 $2^n$ 개로 되어 있고 각 선분이 $\lbrack 0,1\rbrack$ 전체를 지나므로 대각선과 $2^n$ 번 만난다. 따라서 $f\_4^n(x)=x$ 의 해는 정확히 $2^n$ 개다.
- **초기값 민감성(sensitive dependence on initial conditions).** $T$ 는 가까운 두 점의 거리를 한 번에 두 배로 늘리므로, $\theta$ 의 차이가 $10^{-6}$ 이어도 약 $20$ 번 뒤에는 차이가 $1$ 과 같은 크기가 된다. $x\_0$ 를 소수 여섯째 자리까지 알아도 $20$ 해 뒤의 $x\_n$ 은 예측할 수 없다.
- 불변 밀도. $T$ 는 길이를 보존하므로 $\theta$ 가 균등분포이면 $T(\theta)$ 도 균등분포다. $x=h(\theta)$ 로 바꾸면 $f\_4$ 가 보존하는 확률밀도 $\rho(x)=1/(\pi\sqrt{x(1-x)})$ 가 나온다. [에르고딕 정리](ergodic-theorem.md)에 따라 거의 모든 $x\_0$ 의 궤도가 구간 $\lbrack a,b\rbrack$ 에 머무는 햇수의 비율은 $\int\_a^b\rho$ 로 수렴한다.

## Mandelbrot 집합과의 관계

$z=r(1/2-x)$ 로 바꾸면 $x\mapsto rx(1-x)$ 가 $z\mapsto z^2+c$, $c=r(2-r)/4$ 로 바뀐다. $r=3$ 은 $c=-3/4$, $r=1+\sqrt 8$ 은 $c=-7/4$, $r=4$ 는 $c=-2$ 다. 그래서 로지스틱 사상의 분기 그림은 [Mandelbrot 집합](mandelbrot-set.md)의 실수축 부분 $\lbrack -2,1/4\rbrack$ 와 대응하고, 주기 $3$ 의 창은 실수축 위의 작은 Mandelbrot 집합 하나다.

# 활용

- 개체군 모형. R. May 가 해마다 번식하는 생물의 개체수 모형으로 이 식을 놓고, 결정론적인 식에서 주기 배가와 불규칙한 변동이 나온다는 것을 생태학에 보였다[^4].
- Sharkovskii 정리의 예. 연속 구간 사상의 주기점 순서가 $r$ 을 키울 때 $1,2,4,8,\dots$ 의 순서로 채워지고, $r\_\infty$ 를 지난 뒤 홀수 주기가 나타난다.
- 엔트로피 계산. $f\_4$ 는 텐트 사상과 켤레이므로 불변 밀도에 대한 [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)가 $\log 2$ 다.
- 의사난수. $x\_0$ 을 밀도 $\rho$ 로 뽑으면, $x\_n$ 이 $1/2$ 보다 작은지 큰지를 해마다 적은 열은 공정한 동전을 독립으로 던진 열과 같은 분포를 따른다. $h$ 가 증가하고 $h(1/2)=1/2$ 이므로 $x\_n\lt 1/2$ 는 $\theta\_n\lt 1/2$ 와 같은 사건이고, $\theta$ 가 균등분포이면 이 사건들은 서로 독립이며 확률이 각각 $1/2$ 다.

[^1]: M. J. Feigenbaum, "Quantitative universality for a class of nonlinear transformations", Journal of Statistical Physics 19 (1978), 25–52.
[^2]: O. E. Lanford III, "A computer-assisted proof of the Feigenbaum conjectures", Bulletin of the American Mathematical Society 6 (1982), 427–434.
[^3]: D. Singer, "Stable orbits and bifurcation of maps of the interval", SIAM Journal on Applied Mathematics 35 (1978), 260–267.
[^4]: R. M. May, "Simple mathematical models with very complicated dynamics", Nature 261 (1976), 459–467.

# 연관 문서

## 선수지식

- [Sharkovskii 정리](sharkovskii-theorem.md)
- [평균값 정리](mean-value-theorem.md)

## 더 알아보기

- [Hénon 사상](henon-map.md)

#analysis #topology #probability
