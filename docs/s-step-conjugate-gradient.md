# s 단계 공액기울기법

# 개요

**s 단계 공액기울기법(s-step conjugate gradient method)** 은 [공액기울기법](conjugate-gradient.md)의 반복 $s$ 번에 필요한 벡터를 한꺼번에 만들고, 그 벡터들의 내적을 한 번에 모아서 $s$ 번의 반복을 통신 없이 진행하는 반복법이다. 프로세서 수천 개에 나눠 공액기울기법을 돌리면 반복마다 모든 프로세서의 내적 합을 두 번 모아야 하고, 프로세서를 늘릴수록 이 모으기가 반복 시간의 대부분이 된다. s 단계 판은 $s$ 번 반복에 모으기를 한 번만 한다.

# 직관

공액기울기법의 반복 $s$ 번 동안 만들어지는 $p$, $r$ 과 $x$ 의 변화량은 모두 시작 벡터 $p$, $r$ 에 $A$ 를 $s$ 번 이하 곱한 벡터의 일차결합이다. 그래서 시작할 때 $p, Ap, \dots, A^sp$ 와 $r, Ar, \dots, A^{s-1}r$ 을 만들어 두면, 이후 $s$ 번 반복은 이 벡터들에 곱하는 계수만 계산하면 된다.

공액기울기법 문서의 예처럼 다음 행렬과 벡터를 두고 $x_0=0$, $s=2$ 로 한다.

$$
\begin{gathered}
A=\begin{pmatrix}2&1\cr 1&3\end{pmatrix}\cr
b=(1,0)
\end{gathered}
$$

첫 반복에서는 $p_0=r_0=(1,0)$ 이라 벡터 셋 $v_0=r_0=(1,0)$, $v_1=Av_0=(2,1)$, $v_2=Av_1=(5,5)$ 로 충분하다. 공액기울기법에 나오는 내적은 모두 이 벡터들의 일차결합끼리의 내적이므로, $v_i^{\mathsf T}v_j$ 아홉 개만 알면 계산된다. 대칭이라 서로 다른 값은 여섯 개이고, 이 여섯 개를 한 번의 모으기로 함께 더한다.

$r_0$ 의 계수는 $(1,0,0)$ 이고, $Ap_0=v_1$ 이므로 $p_0^{\mathsf T}Ap_0=v_0^{\mathsf T}v_1=2$ 다. 따라서 $\alpha_0=1/2$ 이다. $r_1=v_0-(1/2)v_1$ 의 계수는 $(1,-1/2,0)$ 이고 $r_1^{\mathsf T}r_1$ 은 $1-2\cdot(1/2)\cdot 2+(1/4)\cdot 5=1/4$ 로 계산된다.

$\beta_0=1/4$ 에서 $p_1$ 의 계수는 $(5/4,-1/2,0)$ 이고, $Ap_1$ 의 계수는 한 칸씩 민 $(0,5/4,-1/2)$ 이다. 여섯 개의 내적으로 $p_1^{\mathsf T}Ap_1=5/8$ 이 나와 $\alpha_1=2/5$ 이고, $x_2=v_0-(1/5)v_1=(3/5,-1/5)$ 다. 공액기울기법과 같은 계수와 같은 해가 모으기 한 번으로 나왔다.

# 정의

## Krylov 기저와 Gram 행렬

$p$, $r$ 과 정수 $s\ge 1$ 에서 다음 $n\times(2s+1)$ 행렬을 $s$ 단계 **Krylov 기저 행렬(Krylov basis matrix)** 이라 한다.

$$
V=\bigl\lbrack\thinspace p,\ Ap,\ \dots,\ A^sp,\ r,\ Ar,\ \dots,\ A^{s-1}r\thinspace\bigr\rbrack
$$

$G=V^{\mathsf T}V$ 를 [Gram 행렬](gram-matrix.md) 이라 한다. 직관 절의 첫 반복에서는 $p=r$ 이라 앞의 세 열만 남고, 그 Gram 행렬은 다음 행렬이다.

$$
G=\begin{pmatrix}1&2&5\cr 2&5&15\cr 5&15&50\end{pmatrix}
$$

$V$ 의 열이 일차독립일 필요는 없다. 위의 $G$ 는 세 벡터가 평면에 있어 행렬식이 $0$ 이지만, 계수 벡터 $a$, $c$ 에 대해 $(Va)^{\mathsf T}(Vc)=a^{\mathsf T}Gc$ 이므로 내적 계산에는 문제가 없다.

$T$ 는 각 블록 안에서 계수를 한 칸 아래로 미는 $(2s+1)\times(2s+1)$ 행렬이다. 블록의 마지막 성분이 $0$ 인 계수 벡터 $a$ 에서 $AVa=VTa$ 가 성립한다. 직관 절의 $(5/4,-1/2,0)$ 이 $(0,5/4,-1/2)$ 로 간 것이 $T$ 의 곱이다.

## s 단계 공액기울기법

바깥 반복마다 현재의 $x$, $r$, $p$ 에서 $V$ 와 $G$ 를 만들고, 계수 벡터를 $x'=0$, $r'=e_{s+2}$, $p'=e_1$ 로 둔다. $e_1$ 과 $e_{s+2}$ 는 $V$ 에서 $p$ 와 $r$ 이 놓인 열의 표준 기저 벡터다. 그런 뒤 안쪽 반복마다 다음 갱신식을 위에서부터 차례로 계산한다.

$$
\begin{gathered}
\alpha_j=\frac{r'^{\mathsf T}Gr'}{p'^{\mathsf T}GTp'}\cr
x'\leftarrow x'+\alpha_jp'\cr
\tilde r=r'-\alpha_jTp'\cr
\beta_j=\frac{\tilde r^{\mathsf T}G\tilde r}{r'^{\mathsf T}Gr'}\cr
p'\leftarrow\tilde r+\beta_jp'\cr
r'\leftarrow\tilde r
\end{gathered}
$$

안쪽 반복은 $j=0$ 부터 $s-1$ 까지 돈다. 안쪽 반복이 끝나면 $x\leftarrow x+Vx'$, $r\leftarrow Vr'$, $p\leftarrow Vp'$ 로 되돌아가 다음 바깥 반복을 한다. 이 반복을 s 단계 공액기울기법이라 한다[^1]. 안쪽 반복은 길이 $2s+1$ 인 벡터만 다루므로 모든 프로세서가 같은 계산을 통신 없이 한다. 아래 코드가 그 절차다.

```javascript
function sStepCG(matVec, b, x, s, tol, maxOuter) {
  let r = sub(b, matVec(x));
  let p = r.slice();
  for (let k = 0; k < maxOuter && norm(r) > tol; k++) {
    const V = krylovBasis(matVec, p, r, s);   // 곱 2s-1 번, 열 2s+1 개
    const G = allreduceGram(V);               // 전역 축약 한 번
    const T = shiftMatrix(s);                 // 블록마다 한 칸 미는 행렬
    let xc = zeros(2 * s + 1);
    let rc = unit(2 * s + 1, s + 1);           // r 의 위치
    let pc = unit(2 * s + 1, 0);               // p 의 위치
    let rr = quad(G, rc, rc);                  // rc^T G rc
    for (let j = 0; j < s; j++) {
      const Tp = mul(T, pc);
      const alpha = rr / quad(G, pc, Tp);
      xc = axpy(alpha, pc, xc);
      rc = axpy(-alpha, Tp, rc);
      const rrNew = quad(G, rc, rc);
      pc = axpy(rrNew / rr, pc, rc);           // rc + beta pc
      rr = rrNew;
    }
    x = add(x, mul(V, xc));
    r = mul(V, rc);
    p = mul(V, pc);
  }
  return x;
}
```

# 성질

## 정확한 산술에서 성립하는 동치

정확한 산술에서 s 단계 공액기울기법의 바깥 반복 $k$ 가 끝난 뒤의 $x$, $r$, $p$ 는 공액기울기법의 $x_{s(k+1)}$, $r_{s(k+1)}$, $p_{s(k+1)}$ 과 같다[^1].

증명은 $j$ 에 대한 귀납법으로 한다. 안쪽 반복 $j$ 에서 $Vp'$, $Vr'$ 이 공액기울기법의 $p_{sk+j}$, $r_{sk+j}$ 와 같다는 것을 보인다. $p_{sk+j}$ 는 $p$ 에 $A$ 를 $j$ 번 이하, $r$ 에 $A$ 를 $j-1$ 번 이하 곱한 벡터의 결합이므로 $j\le s-1$ 에서 $p'$ 의 각 블록 마지막 성분이 $0$ 이고 $AVp'=VTp'$ 이다. 그러면 공액기울기법의 내적은 모두 $a^{\mathsf T}Gc$ 꼴로 적히고, 계수 갱신은 공액기울기법의 벡터 갱신에 $V$ 를 곱하기 전의 꼴이다.

## 통신과 계산의 비용

반복 $s$ 번에 공액기울기법은 전역 축약을 $2s$ 번 하고, s 단계 판은 Gram 행렬의 서로 다른 성분 $(2s+1)(s+1)$ 개를 한 번에 더하는 축약 한 번을 한다. 대신 곱은 $s$ 번에서 $2s-1$ 번으로 늘고, Gram 행렬을 만드는 국소 계산이 $n(2s+1)^2$ 정도 든다.

곱 하나에 $20$ 마이크로초, 축약 하나에 $30$ 마이크로초가 드는 계에서 반복 $4$ 번에 드는 시간을 견준다. 공액기울기법은 $4\cdot(20+2\cdot 30)=320$ 마이크로초이고, $s=4$ 인 s 단계 판은 곱 $7$ 번과 축약 한 번으로 $7\cdot 20+30=170$ 마이크로초다. Gram 행렬의 국소 계산은 뺀 값이다.

행렬이 격자의 이웃끼리만 성분을 가지면 $p, Ap, \dots, A^sp$ 를 만드는 곱 $s$ 번의 이웃 통신도 한 번으로 줄일 수 있다. 처음에 경계 바깥 $s$ 겹의 성분을 받아 두면 이후 곱은 받은 성분만으로 계산된다. 이 계산을 **행렬 거듭제곱 핵(matrix powers kernel)** 이라 한다[^2].

## 기저의 조건수와 안정성

$A^jr$ 은 $j$ 가 커지면 절댓값이 가장 큰 [고윳값](eigenvalues.md)의 고유벡터 방향으로 모여서, 위의 $V$ 의 열들은 거의 평행해진다. 직관 절의 $v_1=(2,1)$ 과 $v_2=(5,5)$ 가 이미 이 방향으로 가고 있다. [부동소수점 산술](floating-point-arithmetic.md)에서 계수 계산의 오차는 $V$ 의 조건수만큼 커지므로, 거듭제곱 기저로는 $s$ 를 크게 잡을 수 없다[^3].

거듭제곱 대신 $v_{j+1}=(A-\theta_jI)v_j$ 로 만드는 **Newton 기저(Newton basis)** 나, 고윳값 구간에 맞춘 [Chebyshev 다항식](chebyshev-polynomials.md)의 세 항 점화식으로 만드는 Chebyshev 기저를 쓰면 열들이 덜 평행해진다. 이때 $T$ 는 한 칸 미는 행렬 대신 기저의 점화식 계수로 된 블록 행렬이 된다. Newton 기저에서는 블록이 이중대각이고 Chebyshev 기저에서는 삼중대각이다[^3]. 점화식으로 갱신한 잔차와 실제 잔차 $b-Ax$ 의 차는 몇 바깥 반복마다 $r$ 을 $b-Ax$ 로 다시 계산해서 줄인다[^4].

# 활용

- 분산 메모리 계산기의 큰 대칭 양정부호 계. 전역 축약이 반복 시간을 정하는 규모에서 [파이프라인 공액기울기법](pipelined-conjugate-gradient.md)과 함께 쓰인다. 파이프라인 판은 축약을 곱과 동시에 진행하고, s 단계 판은 축약의 횟수를 $1/(2s)$ 로 줄인다.
- 다른 Krylov 방법. [GMRES](gmres.md)(generalized minimal residual method)에서는 $s$ 개의 기저 벡터를 한꺼번에 만든 뒤 블록 단위로 직교화해서, Arnoldi 직교화의 축약 횟수를 줄인다[^2].
- [다항식 전처리](polynomial-preconditioning.md)와 비교. 다항식 전처리는 곱 여러 번을 고정된 다항식 하나로 묶어 반복 수를 줄이고, s 단계 판은 반복 수를 그대로 두고 반복 $s$ 번의 축약을 하나로 묶는다.

[^1]: A. T. Chronopoulos and C. W. Gear, "s-step iterative methods for symmetric linear systems", *Journal of Computational and Applied Mathematics* 25 (1989), 153–168.
[^2]: M. Hoemmen, *Communication-avoiding Krylov subspace methods*, PhD thesis, University of California, Berkeley, 2010.
[^3]: E. Carson, *Communication-Avoiding Krylov Subspace Methods in Theory and Practice*, PhD thesis, University of California, Berkeley, 2015.
[^4]: E. Carson and J. Demmel, "A residual replacement strategy for improving the maximum attainable accuracy of s-step Krylov subspace methods", *SIAM Journal on Matrix Analysis and Applications* 35 (2014), 22–43.

# 연관 문서

## 선수지식

- [공액기울기법](conjugate-gradient.md)
- [Gram 행렬](gram-matrix.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
