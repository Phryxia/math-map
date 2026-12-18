# 비대칭 Chebyshev 반복

# 개요

**비대칭 Chebyshev 반복(nonsymmetric Chebyshev iteration)** 은 고윳값이 복소평면의 타원 안에 있는 행렬의 연립방정식 $Ax=b$ 를, 타원에 맞춘 [Chebyshev 다항식](chebyshev-polynomials.md)으로 걸음마다 보폭을 바꾸어 푸는 반복법이다. 대류가 섞인 확산 방정식을 이산화한 행렬처럼 고윳값이 실수가 아니면, 고윳값이 실수 구간에 있다고 가정한 [Chebyshev 반복](chebyshev-iteration.md)을 그대로 쓸 수 없다. 구간 대신 고윳값을 둘러싼 타원을 정하면 같은 세 항 점화식이 실수 산술로 계산되고, 오차는 타원의 모양으로 정해지는 비율로 줄어든다.

# 직관

다음 행렬의 고윳값은 $2+i$ 와 $2-i$ 다.

$$
A=\begin{pmatrix}2&-1\cr 1&2\end{pmatrix}
$$

$x_{k+1}=x_k+\omega(b-Ax_k)$ 로 풀면 오차의 고유벡터 성분은 걸음마다 $1-\omega\lambda$ 배가 된다. 실수 $\omega$ 에서 다음 값은 $\omega=2/5$ 일 때 가장 작은 $1/5$ 다.

$$
\vert 1-\omega(2\pm i)\vert^2=(1-2\omega)^2+\omega^2
$$

그러므로 오차는 걸음마다 $1/\sqrt5\approx 0.447$ 배, 두 걸음에 $1/5$ 배가 된다.

두 걸음의 배율 $p(\lambda)$ 는 $p(0)=1$ 인 이차다항식이다. Chebyshev 반복은 고윳값 구간을 $\lbrack -1,1\rbrack$ 로 보내는 변수에서 $T_2$ 를 썼다.

여기서는 두 고윳값을 잇는 선분을 $\lbrack -1,1\rbrack$ 로 보내는 $t=(2-\lambda)/i$ 를 쓴다. $\lambda=2+i$ 는 $t=-1$, $\lambda=2-i$ 는 $t=1$, $\lambda=0$ 은 $t=-2i$ 로 간다. $T_2(t)=2t^2-1$ 을 $\lambda=0$ 일 때의 값 $T_2(-2i)=-9$ 로 나누면 다음 다항식이 나온다.

$$
p(\lambda)=\frac{T_2\bigl((2-\lambda)/i\bigr)}{T_2(-2i)}=\frac{2(2-\lambda)^2+1}{9}
$$

$p(2\pm i)=-1/9$ 이므로 두 걸음 뒤의 오차는 $1/5$ 대신 $1/9$ 배다. 계수가 실수라서 실수 벡터만으로 계산된다.

세 걸음이면 $\vert T_3(-2i)\vert=38$ 이므로 $1/38$ 배이고, 보폭 하나로는 $1/(5\sqrt5)\approx 1/11.2$ 배다. 고윳값이 $2-i$ 와 $2+i$ 를 잇는 선분 위 어디에 있어도 $t$ 는 $\lbrack -1,1\rbrack$ 에 있으므로 같은 배율이 상한이 된다.

# 정의

## 타원

$d\gt 0$ 을 실수, $c$ 를 $0$ 이 아닌 실수나 순허수라 하자. $R\ge 1$ 에 대해 다음 곡선을 **타원 $E_R(d,c)$** 라 하고, 그 안쪽까지 포함한 영역도 같은 이름으로 부른다.

$$
E_R(d,c)=\left\lbrace d-c\thinspace\frac{w+w^{-1}}{2}\thinspace:\thinspace\vert w\vert=R\right\rbrace
$$

중심은 $d$, 초점은 $d\pm c$ 이고, 실수축에 대해 대칭이다. $R=1$ 이면 두 초점을 잇는 선분이다. $c$ 가 실수이면 초점이 실수축 위에 있고, 순허수이면 실수축에 수직인 선 위에 있다. 직관 절은 $d=2$, $c=i$, $R=1$ 이다.

## 반복

$A$ 의 고윳값이 $0$ 을 포함하지 않는 타원 $E_R(d,c)$ 안에 있다고 하자. 비대칭 Chebyshev 반복의 $k$ 번째 근사해 $x_k$ 는 오차 $e_k=x_k-x^\ast$ 가 다음 두 식으로 정해지는 벡터다[^1].

$$
\begin{gathered}
e_k=p_k(A)e_0\cr
p_k(z)=\frac{T_k\bigl((d-z)/c\bigr)}{T_k(d/c)}
\end{gathered}
$$

$c$ 가 실수이고 $R=1$ 이면 $d\pm c$ 가 $b$ 와 $a$ 인 Chebyshev 반복이다.

## 실수 점화식

$T_{k+1}(t)=2tT_k(t)-T_{k-1}(t)$ 에서 Chebyshev 반복과 같은 세 항 점화식이 나온다. $c$ 가 순허수이면 그 점화식의 중간값은 순허수지만, 갱신에 들어가는 곱은 모두 $c^2$ 만으로 적힌다. $q_0=1$ 로 두고 다음 점화식을 쓰면 계산이 실수 산술로 이루어진다.

$$
q_{k+1}=\frac{1}{2-q_kc^2/d^2}
$$

```javascript
// 고윳값이 0 을 포함하지 않는 타원 E(d, c) 안에 있는 A. c2 는 c 의 제곱(실수)
function chebyshevNonsymmetric(matvec, b, x0, d, c2, steps) {
  let x = x0, r = sub(b, matvec(x0));
  let q = 1;
  let dir = scale(r, 1 / d);
  for (let k = 0; k < steps; k++) {
    x = add(x, dir);
    r = sub(r, matvec(dir));
    const qNext = 1 / (2 - (q * c2) / (d * d));
    dir = add(scale(dir, (qNext * q * c2) / (d * d)), scale(r, (2 * qNext) / d));
    q = qNext;
  }
  return x;
}
```

직관 절에서 $c^2=-1$ 이고 $q_1=4/9$ 다. 둘째 걸음의 방향은 앞 방향의 $-1/9$ 배와 잔차의 $4/9$ 배의 합이다.

# 성질

## 수렴률

$t=(w+w^{-1})/2$ 로 두면 $T_k(t)=(w^k+w^{-k})/2$ 다. 그러므로 $E_R(d,c)$ 위에서 $\vert T_k\bigl((d-z)/c\bigr)\vert\le(R^k+R^{-k})/2$ 이다. $(w_0+w_0^{-1})/2=d/c$ 이고 $\vert w_0\vert\gt 1$ 인 $w_0$ 을 잡으면 다음 상한이 성립한다[^1].

$$
\max_{z\in E_R(d,c)}\vert p_k(z)\vert=\frac{R^k+R^{-k}}{\vert w_0^k+w_0^{-k}\vert}\approx\left(\frac{R}{\vert w_0\vert}\right)^k
$$

직관 절에서 $w_0+w_0^{-1}=-4i$ 의 근은 $w_0=i(-2\pm\sqrt5)$ 이고 $\vert w_0\vert=2+\sqrt5$ 다. 걸음당 배율은 점근적으로 $1/(2+\sqrt5)\approx 0.236$ 이고, 보폭 하나의 $0.447$ 보다 작다.

## 원점을 감싸는 고윳값

$p(0)=1$ 인 다항식 $p$ 와 원점을 감싸는 닫힌 곡선 $\Gamma$ 에 대해 [최대 절댓값 원리](maximum-modulus-principle.md)에 따라 $\max_{\Gamma}\vert p\vert\ge 1$ 이다. 그러므로 고윳값이 원점을 감싸는 곡선을 채우면 어떤 다항식 반복도 오차를 줄이는 상한을 주지 못한다. 타원이 $0$ 을 포함하면 $\vert w_0\vert\le R$ 이 되어 위 상한도 $1$ 이상이다.

## 비정규 행렬

$A=V\Lambda V^{-1}$ 로 대각화되고 $\kappa(V)=\Vert V\Vert\thinspace\Vert V^{-1}\Vert$ 라 하면 다음 부등식이 성립한다.

$$
\Vert e_k\Vert\le\kappa(V)\max_{\lambda}\vert p_k(\lambda)\vert\thinspace\Vert e_0\Vert
$$

$\lambda$ 는 $A$ 의 고윳값 전체를 돈다. 고유벡터가 거의 평행해 $\kappa(V)$ 가 크면 상한이 작아지기 전에 오차가 먼저 커질 수 있다. 직관 절의 행렬은 직교 행렬의 상수배라 $\kappa(V)=1$ 이다.

## 최적성

실수 구간에서 Chebyshev 다항식은 $p(0)=1$ 인 다항식 가운데 최대 절댓값이 가장 작다. 타원에서는 $k\to\infty$ 일 때 배율의 $k$ 제곱근이 최적값과 같아지지만, 각 $k$ 에서 정확한 최적은 아닌 경우가 있다[^2].

## 타원의 추정

$d$ 와 $c$ 는 고윳값의 위치에서 정한다. Manteuffel 의 적응 방법(adaptive procedure)은 [거듭제곱법](power-iteration.md)이나 Arnoldi 반복으로 얻은 고윳값 근사의 볼록 껍질을 감싸고 $R/\vert w_0\vert$ 가 가장 작은 타원을 고르고, 반복 중에 새 근사가 나오면 타원을 다시 고른다[^3].

# 활용

- 내적 없는 비대칭 풀이. 걸음마다 행렬-벡터 곱 한 번과 벡터 덧셈만 들어서, [GMRES](gmres.md)처럼 내적을 모으는 통신이 병렬 계산의 병목인 경우에 쓴다. GMRES 몇 걸음으로 고윳값을 어림하고 그 뒤를 이 반복으로 잇는 혼합 방법이 있고, GMRES 의 잔차 다항식을 그대로 되풀이하는 [혼합 GMRES 방법](hybrid-gmres.md)도 같은 목적에 쓴다.
- 비대칭 [다항식 전처리](polynomial-preconditioning.md). 타원에 맞춘 $p_k$ 로 $I-q(A)A=p_k(A)$ 인 $q$ 를 정하면 $q(A)$ 가 $A^{-1}$ 의 근사다.
- 비대칭 고윳값 문제의 거르기. 원하지 않는 고윳값을 감싼 타원에서 작은 $p_k$ 를 Arnoldi 반복의 시작 벡터에 곱해 원하는 고윳값 방향의 성분을 상대적으로 키운다[^4].

[^1]: T. A. Manteuffel, "The Tchebychev iteration for nonsymmetric linear systems", *Numerische Mathematik* 28 (1977), 307–327.

[^2]: B. Fischer and R. Freund, "Chebyshev polynomials are not always optimal", *Journal of Approximation Theory* 65 (1991), 261–272.

[^3]: T. A. Manteuffel, "Adaptive procedure for estimating parameters for the nonsymmetric Tchebychev iteration", *Numerische Mathematik* 31 (1978), 183–208.

[^4]: Y. Saad, "Chebyshev acceleration techniques for solving nonsymmetric eigenvalue problems", *Mathematics of Computation* 42 (1984), 567–588.

# 연관 문서

## 선수지식

- [Chebyshev 반복](chebyshev-iteration.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation #complex_analysis
