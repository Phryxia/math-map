# Wirtinger 부등식

# 개요

**Wirtinger 부등식(Wirtinger inequality)** 은 평균이 $0$ 인 주기함수의 크기를 도함수의 크기로 제한하는 부등식이다. 길이가 $2\pi$ 인 고리 모양 줄의 높이가 평균 $0$ 둘레에서 흔들린다고 하자. 줄이 높이 올라가려면 어딘가에서 가파르게 오르내려야 한다. 이 부등식은 높이의 제곱의 적분이 기울기의 제곱의 적분보다 크지 않음을 [Fourier 급수](fourier-series.md)의 계수로 보인다.

# 직관

평균이 $0$ 이고 주기가 $2\pi$ 인 함수에서 비 $\Vert f\Vert\_{L^2}/\Vert f'\Vert\_{L^2}$ 가 얼마나 커질 수 있는지 묻는다. $f(t)=\sin t$ 를 넣으면 $f'(t)=\cos t$ 이고 한 주기에서 두 함수의 제곱 적분이 모두 $\pi$ 이므로 비가 $1$ 이다.

$f(t)=\sin kt$ 를 넣으면 $f'(t)=k\cos kt$ 이므로 제곱 적분은 $\pi$ 와 $k^2\pi$ 이고 비가 $1/k$ 다. 진동이 빠를수록 도함수가 커져 비가 작아진다. 가장 느린 진동은 $k=1$ 이고, $k=0$ 은 상수함수인데 평균이 $0$ 이라는 조건이 그것을 막는다.

임의의 함수에서는 $\sin kt$ 와 $\cos kt$ 를 더해 쓴다. Fourier 계수를 $c\_n$ 이라 하면 한 주기에서 제곱 적분이 계수의 제곱 합으로 적히고, 미분은 $n$ 차 계수에 $in$ 을 곱하므로 도함수 쪽 합에는 $n^2$ 이 붙는다.

평균이 $0$ 이라는 조건은 $c\_0=0$ 이라는 뜻이므로 합에 남는 $n$ 은 모두 $\vert n\vert\ge 1$ 이고, 따라서 $n^2\ge 1$ 이다. 항마다 계수의 제곱이 $n^2$ 배 이하이므로 두 합을 비교하면 부등식이 나오고, 등호는 $\vert n\vert=1$ 인 항만 남을 때다.

# 정의

## 조건

$f:\mathbb{R}\to\mathbb{R}$ 가 주기 $2\pi$ 이고 절대연속이며 $f'\in L^2(0,2\pi)$ 라 한다. 평균 조건은 다음이다.

$$
\int\_0^{2\pi}f(t)\thinspace dt=0
$$

$\sin t$, $\cos 2t$, $\sin t+\cos 3t$ 는 조건을 만족하고, 상수함수 $1$ 은 평균 조건을 만족하지 않는다. $\vert t\vert-\pi/2$ 를 $\lbrack -\pi,\pi\rbrack$ 에서 주기 $2\pi$ 로 늘인 함수는 꺾인 점이 있지만 절대연속이고 평균이 $0$ 이므로 조건을 만족한다.

# 성질

## 부등식

정의 절의 조건에서 다음이 성립한다[^1].

$$
\int\_0^{2\pi}f(t)^2\thinspace dt\le\int\_0^{2\pi}f'(t)^2\thinspace dt
$$

등호가 성립하는 것은 $f(t)=a\cos t+b\sin t$ 인 것과 동치다.


## Fourier 계수로 쓴 증명

$f$ 의 Fourier 계수를 $c\_n=\frac{1}{2\pi}\int\_0^{2\pi}f(t)e^{-int}\thinspace dt$ 라 하면 Parseval 등식(Parseval's identity)이 두 적분을 계수로 준다.

$$
\int\_0^{2\pi}f^2=2\pi\sum\_{n\in\mathbb{Z}}\vert c\_n\vert^2,\qquad\int\_0^{2\pi}(f')^2=2\pi\sum\_{n\in\mathbb{Z}}n^2\vert c\_n\vert^2
$$

도함수의 계수가 $inc\_n$ 인 것은 [부분적분](integration-by-parts.md)으로 얻는다. $f$ 의 주기가 $2\pi$ 라 경계항 $f(t)e^{-int}$ 가 두 끝에서 같아 지워지고, $e^{-int}$ 의 도함수 $-ine^{-int}$ 에서 $in$ 이 나온다. 평균 조건이 $c\_0=0$ 을 주므로 두 합에서 $n=0$ 항이 빠지고, 남은 항에서 $n^2\ge 1$ 이다. 두 합의 차는 $2\pi\sum(n^2-1)\vert c\_n\vert^2\ge 0$ 이고, 이 값이 $0$ 인 것은 $\vert n\vert\ge 2$ 인 모든 계수가 $0$ 인 것과 동치다. 그때 $f=c\_1e^{it}+c\_{-1}e^{-it}$ 이고, $f$ 가 실수값이라 $c\_{-1}=\overline{c\_1}$ 이어서 $a\cos t+b\sin t$ 꼴이다.

## 상수의 최적성

주기를 $L$ 로 바꾸면 부등식은 다음 꼴이 된다.

$$
\int\_0^{L}f^2\le\Bigl(\frac{L}{2\pi}\Bigr)^2\int\_0^{L}(f')^2
$$

$f(t)=\sin(2\pi t/L)$ 에서 등호가 성립하므로 상수 $(L/2\pi)^2$ 보다 작은 상수로는 부등식이 거짓이다. 주기 $2\pi$ 의 경우에서 옮기려면 $g(s)=f(Ls/2\pi)$ 로 둔다. $t=Ls/2\pi$ 라 $dt=\frac{L}{2\pi}ds$ 이고 $f'(t)=\frac{2\pi}{L}g'(s)$ 이므로 다음이다.

$$
\begin{aligned}
\int\_0^Lf^2\thinspace dt&=\frac{L}{2\pi}\int\_0^{2\pi}g^2\thinspace ds\cr
&\le\frac{L}{2\pi}\int\_0^{2\pi}(g')^2\thinspace ds\cr
&=\Bigl(\frac{L}{2\pi}\Bigr)^2\int\_0^L(f')^2\thinspace dt
\end{aligned}
$$

## Dirichlet 경계조건 판본

$f(0)=f(L)=0$ 이면 평균 조건 없이 다음이 성립한다.

$$
\int\_0^{L}f^2\le\Bigl(\frac{L}{\pi}\Bigr)^2\int\_0^{L}(f')^2
$$

증명은 $f$ 를 홀함수로 확장해 주기 $2L$ 의 경우로 옮기는 것이다. 홀함수의 평균이 $0$ 이라 주기 $2L$ 판본을 쓸 수 있고, 그 상수가 $(2L/2\pi)^2=(L/\pi)^2$ 이다. $\lbrack -L,L\rbrack$ 위의 두 적분은 각각 $\lbrack 0,L\rbrack$ 위 적분의 두 배라 비가 그대로다. 확장한 함수의 Fourier 급수에 사인 항만 남으므로, $n$ 차 항의 주파수가 $n\pi/L$ 이고 가장 작은 것이 $\pi/L$ 이다. 등호는 $f(t)=a\sin(\pi t/L)$ 에서 성립한다.

## 고차원 판본

두 판본은 모두 [Sobolev 공간](sobolev-spaces.md)의 [Poincaré 부등식](poincare-inequality.md)의 일차원 경우다. 고차원에서는 최적 상수가 영역의 첫 Laplace [고윳값](eigenvalues.md)의 역수의 제곱근이고, 일차원 구간에서 그 고윳값이 $(\pi/L)^2$ 다. 고차원의 최적 상수는 공을 뺀 일반 영역에서 닫힌 꼴로 적히지 않는다.

# 활용

- [등주부등식](isoperimetric-inequality.md)의 Hurwitz 증명. 둘레가 $L$ 인 폐곡선을 호장으로 매개화하고 좌표함수의 평균을 평행이동으로 $0$ 으로 맞추면, 이 부등식이 둘러싼 면적을 둘레로 제한하는 단계가 되어 등주부등식이 나온다.
- 고윳값의 변분 특징. 부등식의 최적 상수를 찾는 문제는 [Rayleigh 몫](rayleigh-quotient.md) $\int(f')^2/\int f^2$ 의 최소화이고, 그 최솟값이 [Sturm–Liouville 문제](sturm-liouville.md)의 첫 고윳값이다.
- 주기해의 유일성. 비선형 주기 경계값 문제에서 두 해의 차에 이 부등식을 쓰면, 비선형항의 Lipschitz 상수가 $1$ 보다 작을 때 차가 $0$ 이 된다.

[^1]: G. H. Hardy, J. E. Littlewood, G. Pólya, *Inequalities*, 2판, Cambridge University Press, 1952, 7.7 절.

# 연관 문서

## 선수지식

- [Fourier 급수](fourier-series.md)

## 더 알아보기

- [Poincaré 부등식](poincare-inequality.md)
- [Opial 부등식](opial-inequality.md)

#analysis #functional_analysis
