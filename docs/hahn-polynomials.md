# Hahn 다항식

# 개요

**Hahn 다항식(Hahn polynomials)** 은 정수 $0,1,\dots,N$ 위에서만 값을 보는 가중 내적에 대해 서로 직교하는 다항식이다. 같은 간격으로 세 번 잰 값 $2,5,6$ 에 가장 잘 맞는 직선을 구하려면, 세 점 위에서 서로 직교하는 다항식으로 측정값을 나누면 계수가 내적 하나씩으로 나온다. Hahn 다항식은 측정점이 $N+1$ 개의 정수이고 점마다 무게가 다를 때 이런 직교 다항식을 한 식으로 준다.

# 직관

측정점 $x=0,1,2$ 에서 세 다항식 $Q_0=1$, $Q_1=1-x$, $Q_2=1-6x+3x^2$ 의 값은 $(1,1,1)$, $(1,0,-1)$, $(1,-2,1)$ 이다. 세 값 벡터는 서로 내적이 $0$ 이다. $Q_1$ 과 $Q_2$ 는 $1\cdot 1+0\cdot(-2)+(-1)\cdot 1=0$ 이다.

측정값 $y=(2,5,6)$ 을 이 세 벡터로 나눈다. 계수는 $y$ 와 각 벡터의 내적을 그 벡터의 제곱 길이로 나눈 값이다.

$$
\frac{2+5+6}{3}=\frac{13}{3},\qquad\frac{2-6}{2}=-2,\qquad\frac{2-10+6}{6}=-\frac13
$$

그래서 $y=\frac{13}{3}Q_0-2Q_1-\frac13Q_2$ 이고, $x=1$ 에서 $\frac{13}{3}+\frac23=5$ 다. $Q_2$ 항을 버린 $\frac{13}{3}-2(1-x)=\frac73+2x$ 가 세 점에 가장 잘 맞는 직선이다. 버린 항 $-\frac13Q_2$ 의 값 $(-\frac13,\frac23,-\frac13)$ 이 남는 오차이고, $Q_0$ 과 $Q_1$ 에 직교하므로 직선을 바꿔도 오차가 줄지 않는다.

# 정의

$(a)\_k=a(a+1)\cdots(a+k-1)$, $(a)\_0=1$ 이라 하자. 음이 아닌 정수 $N$ 과 $\alpha,\beta\gt -1$ 에 대해 $n=0,1,\dots,N$ 차 다항식

$$
Q_n(x;\alpha,\beta,N)=\sum_{k=0}^{n}\frac{(-n)\_k\thinspace(n+\alpha+\beta+1)\_k\thinspace(-x)\_k}{(\alpha+1)\_k\thinspace(-N)\_k\thinspace k!}
$$

을 **Hahn 다항식** 이라 한다[^1]. $(-n)\_k$ 는 $k\gt n$ 이면 $0$ 이므로 합은 $k=n$ 에서 끝난다. 직관 절의 세 다항식은 $N=2$, $\alpha=\beta=0$ 이다. $n=1$ 이면 $k=1$ 항이 $\frac{(-1)(2)(-x)}{(1)(-2)(1)}=-x$ 라서 $Q_1=1-x$ 다.

가중함수는 다음과 같다.

$$
w(x)=\binom{\alpha+x}{x}\binom{\beta+N-x}{N-x},\qquad x=0,1,\dots,N
$$

$\alpha=\beta=0$ 이면 모든 점의 무게가 $1$ 이고, 이때의 $Q_n$ 을 이산 Chebyshev 다항식(discrete Chebyshev polynomials) 또는 Gram 다항식이라 한다. $w$ 를 합이 $1$ 이 되게 나누면 시행 수 $N$, 모수 $\alpha+1$, $\beta+1$ 인 베타이항분포(beta-binomial distribution)의 확률이다.

# 성질

## 직교 관계

$m\ne n$ 이면 $\sum_{x=0}^{N}w(x)Q_m(x)Q_n(x)=0$ 이고, $m=n$ 이면 합이 다음 값이다[^1].

$$
h_n=\frac{(-1)^n\thinspace(n+\alpha+\beta+1)\_{N+1}\thinspace(\beta+1)\_n\thinspace n!}{(2n+\alpha+\beta+1)\thinspace(\alpha+1)\_n\thinspace(-N)\_n\thinspace N!}
$$

직관 절에서는 $h_0=3$, $h_1=2$, $h_2=6$ 이다. $n=2$ 이면 분자가 $(3)\_3\cdot(1)\_2\cdot 2=60\cdot 2\cdot 2=240$, 분모가 $5\cdot 2\cdot 2\cdot 2=40$ 이다.

## 연속 극한과 이항 극한

$x=Nt$ 로 두고 $N\to\infty$ 로 보내면 Hahn 다항식은 구간 $\lbrack 0,1\rbrack$ 위의 Jacobi 다항식이 되고, 가중함수는 $t^\alpha(1-t)^\beta$ 에 비례하게 된다. $\alpha=pt$, $\beta=(1-p)t$ 로 두고 $t\to\infty$ 로 보내면 가중함수가 이항분포 $\binom Nxp^x(1-p)^{N-x}$ 에 비례하게 되고, Hahn 다항식은 [Krawtchouk 다항식](krawtchouk-polynomials.md)이 된다[^1].

## 차분 방정식

모든 [직교다항식](orthogonal-polynomials.md)처럼 Hahn 다항식은 삼항 점화식을 만족한다. 이에 더해 $x$ 에 대한 2계 차분 방정식의 고유함수이고, $Q_n$ 의 고윳값은 다음과 같다[^1].

$$
n(n+\alpha+\beta+1)
$$

고전 직교다항식이 2계 미분 방정식의 고유함수인 것의 이산판이다.

# 활용

- 이산 최소제곱. 같은 간격으로 잰 측정값에 차수 $d$ 이하 다항식을 맞출 때, 이산 Chebyshev 다항식으로 전개해 $d+1$ 번째 항부터 버린다. 차수를 하나 올려도 앞의 계수가 바뀌지 않는다.
- [연관 체계](association-schemes.md). Johnson 체계의 둘째 고윳값 행렬의 성분이 Hahn 다항식의 값이고, 첫째 고윳값 행렬의 성분인 [Eberlein 다항식](eberlein-polynomials.md)과 짝을 이룬다[^2].
- 분산분석의 직교 대비. 처리 수준이 같은 간격일 때 선형 효과와 2차 효과를 가르는 대비 계수 $(-1,0,1)$, $(1,-2,1)$ 이 $N=2$ 의 이산 Chebyshev 다항식의 값이다.

[^1]: R. Koekoek, P. A. Lesky, R. F. Swarttouw, Hypergeometric Orthogonal Polynomials and Their q-Analogues, Springer (2010), 9.5 절.

[^2]: P. Delsarte, "Hahn polynomials, discrete harmonics, and t-designs", SIAM Journal on Applied Mathematics 34 (1978), 157–166.

# 연관 문서

## 선수지식

- [직교다항식](orthogonal-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #combinatorics #probability
