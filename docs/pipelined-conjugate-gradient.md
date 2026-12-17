# 파이프라인 공액기울기법

# 개요

**파이프라인 공액기울기법(pipelined conjugate gradient method)** 은 [공액기울기법](conjugate-gradient.md)의 계산 순서를 고쳐, 모든 프로세서가 내적 값을 기다리는 동안 행렬-벡터 곱을 함께 하게 만든 반복법이다. 미지수가 아주 많은 계를 프로세서 수천 개에 나눠 공액기울기법으로 풀면, 프로세서를 늘려 각자의 계산이 줄어도 반복 하나의 시간이 거의 줄지 않는다. 반복마다 내적 두 개를 모든 프로세서에서 모아야 하고, 모으기가 끝나야 다음 계산이 시작된다.

파이프라인 판은 두 내적을 한 번에 모으고, 그 모으기를 행렬-벡터 곱과 동시에 진행해서 반복 하나의 시간을 두 일 가운데 긴 쪽으로 줄인다.

# 직관

공액기울기법의 반복 하나는 행렬-벡터 곱 $Ap_k$ 하나, 내적 $p_k^{\mathsf T}Ap_k$ 와 $r_{k+1}^{\mathsf T}r_{k+1}$ 둘, 벡터 갱신 셋으로 되어 있다. 행렬의 행과 벡터의 성분을 프로세서마다 나눠 가지면, 곱 $Ap_k$ 는 이웃 프로세서와 경계 성분만 주고받으면 된다. 내적은 모든 프로세서의 부분합을 더해 그 합을 다시 모두에게 알려야 한다. 프로세서 $P$ 개에서 이 합은 두 개씩 더해 가는 나무 모양으로 모으므로 $\log_2 P$ 단계가 든다.

프로세서 $1024$ 개에서 곱 하나에 $20$ 마이크로초, 내적 하나의 모으기에 $30$ 마이크로초가 드는 계를 놓는다. $\alpha_k$ 는 $Ap_k$ 가 나와야 계산되고, $\beta_k$ 는 $r_{k+1}$ 이 나와야 계산된다. 그래서 곱, 모으기, 모으기가 차례로 일어나 반복 하나에 $20+30+30=80$ 마이크로초가 든다.

프로세서를 $2048$ 개로 늘리면 곱은 $10$ 마이크로초로 줄지만 모으기는 한 단계가 늘어 $33$ 마이크로초가 된다. 반복 하나는 $10+33+33=76$ 마이크로초로 거의 그대로다.

두 모으기가 차례를 기다리고, 곱과 모으기가 서로를 기다려서 시간이 줄지 않았다. 먼저 두 내적을 같은 벡터로 적어 한 번에 모은다. $w_k=Ar_k$ 를 따로 들고 다니면 $p_k^{\mathsf T}Ap_k$ 는 $r_k^{\mathsf T}r_k$ 와 $w_k^{\mathsf T}r_k$ 로 계산되고, 이 두 내적은 $r_k$ 와 $w_k$ 만 쓰므로 한 번의 모으기로 함께 더한다. 프로세서 $1024$ 개에서 반복 하나는 $20+30=50$ 마이크로초가 된다.

남은 기다림은 곱과 모으기 사이다. 다음 반복에 필요한 곱 $Aw_k$ 는 두 내적의 값을 쓰지 않으므로, 모으기를 보내 놓고 그 결과가 오는 동안 곱을 한다. $Ap_k$ 와 $Ar_{k+1}$ 은 곱을 새로 하지 않고 $Aw_k$ 와 앞 반복의 벡터를 점화식으로 이어 만든다. 반복 하나는 $\max(20,30)=30$ 마이크로초에 벡터 갱신 몇 개를 더한 시간이 된다.

# 정의

## 전역 축약과 동기화 지점

**전역 축약(global reduction)** 은 프로세서마다 가진 값을 모두 더하고 그 합을 모든 프로세서에 알리는 통신이다. 전역 축약의 결과가 올 때까지 어느 프로세서도 다음 계산을 시작할 수 없는 곳을 **동기화 지점(synchronization point)** 이라 한다. 직관 절의 공액기울기법은 반복마다 동기화 지점이 둘이다.

축약을 보내 놓고 결과를 나중에 받는 통신을 **비차단 축약(non-blocking reduction)** 이라 한다. 보낸 때와 받는 때 사이에는 그 결과를 쓰지 않는 계산을 할 수 있다.

## Chronopoulos–Gear 공액기울기법

$x_0$ 에서 $r_0=b-Ax_0$, $w_0=Ar_0$ 으로 두고 $k=0,1,2,\dots$ 에서 다음 아홉 식을 차례로 되풀이하는 반복을 **Chronopoulos–Gear 공액기울기법(Chronopoulos–Gear conjugate gradient method)** 이라 한다[^1].

$$
\begin{gathered}
\gamma_k=r_k^{\mathsf T}r_k \cr
\delta_k=w_k^{\mathsf T}r_k \cr
\beta_k=\frac{\gamma_k}{\gamma_{k-1}} \cr
\alpha_k=\frac{\gamma_k}{\delta_k-\beta_k\gamma_k/\alpha_{k-1}} \cr
p_k=r_k+\beta_kp_{k-1} \cr
s_k=w_k+\beta_ks_{k-1} \cr
x_{k+1}=x_k+\alpha_kp_k \cr
r_{k+1}=r_k-\alpha_ks_k \cr
w_{k+1}=Ar_{k+1}
\end{gathered}
$$

$k=0$ 에서는 $\beta_0=0$, $\alpha_0=\gamma_0/\delta_0$, $p_0=r_0$, $s_0=w_0$ 이다. 두 내적 $\gamma_k$ 와 $\delta_k$ 가 모두 $r_k$ 와 $w_k$ 로 계산되므로 반복마다 동기화 지점이 하나다. 곱 $w_{k+1}=Ar_{k+1}$ 은 $\alpha_k$ 가 나온 뒤에야 할 수 있어서 곱과 축약은 겹치지 않는다.

## 파이프라인 공액기울기법

Chronopoulos–Gear 공액기울기법의 곱 $w_{k+1}=Ar_{k+1}$ 을 다음 세 식의 점화식으로 바꾸고, 곱 $q_k=Aw_k$ 를 $\gamma_k$, $\delta_k$ 의 축약과 동시에 하는 반복을 파이프라인 공액기울기법이라 한다[^2].

$$
\begin{gathered}
q_k=Aw_k \cr
z_k=q_k+\beta_kz_{k-1} \cr
w_{k+1}=w_k-\alpha_kz_k
\end{gathered}
$$

$k=0$ 에서는 $z_0=q_0$ 이다. 아래 코드가 그 절차다. `startAllreduce` 는 비차단 축약을 보내고, `wait` 는 그 결과를 받는다.

```javascript
function pipelinedCG(matVec, b, x, tol, maxIter) {
  let r = sub(b, matVec(x));
  let w = matVec(r);
  let p, s, z, alpha, gammaOld;
  for (let k = 0; k < maxIter; k++) {
    const req = startAllreduce([dot(r, r), dot(w, r)]); // 결과를 기다리지 않는다
    const q = matVec(w);                                  // 축약이 오가는 동안 곱한다
    const [gamma, delta] = req.wait();
    if (Math.sqrt(gamma) <= tol) break;
    if (k === 0) {
      alpha = gamma / delta;
      p = r.slice(); s = w.slice(); z = q.slice();
    } else {
      const beta = gamma / gammaOld;
      alpha = gamma / (delta - (beta * gamma) / alpha);
      p = axpy(beta, p, r); // r + beta p
      s = axpy(beta, s, w); // w + beta s,  A p 와 같다
      z = axpy(beta, z, q); // q + beta z,  A s 와 같다
    }
    x = axpy(alpha, p, x);
    r = axpy(-alpha, s, r);
    w = axpy(-alpha, z, w); // A r 과 같다
    gammaOld = gamma;
  }
  return x;
}
```

공액기울기법 문서의 예인 다음 $A$ 와 $b$ 를 두고 $x_0=0$ 에서 시작한다.

$$
\begin{gathered}
A=\begin{pmatrix}2&1\cr 1&3\end{pmatrix} \cr
b=(1,0)
\end{gathered}
$$

$r_0=(1,0)$, $w_0=(2,1)$ 에서 $\gamma_0=1$, $\delta_0=2$ 이므로 $\alpha_0=1/2$ 이다. 축약과 함께 계산한 $q_0=(5,5)$ 가 $z_0$ 이고, $x_1=(1/2,0)$, $r_1=(0,-1/2)$, $w_1=(-1/2,-3/2)$ 이 나온다. $w_1$ 은 곱 없이 점화식으로 얻었지만 $Ar_1$ 과 같다.

다음 반복에서 $\gamma_1=1/4$, $\delta_1=3/4$, $\beta_1=1/4$ 이다. 따라서 $\alpha_1=(1/4)/(3/4-1/8)=2/5$ 이고, $p_1=(1/4,-1/2)$, $s_1=(0,-5/4)$ 에서 $x_2=(3/5,-1/5)$ 가 나온다. 공액기울기법과 같은 계수와 같은 해다.

# 성질

## 정확한 산술일 때의 동치

정확한 산술에서 파이프라인 공액기울기법의 $x_k$, $r_k$, $p_k$, $\alpha_k$, $\beta_k$ 는 공액기울기법의 것과 같고, $s_k=Ap_k$, $w_k=Ar_k$, $z_k=As_k$ 다[^2].

증명은 $k$ 에 대한 귀납법으로 한다. $p_k$, $r_{k+1}$ 의 점화식 양변에 $A$ 를 곱하면 다음 세 식이 나오고, 이것이 $s_k$, $z_k$, $w_{k+1}$ 의 점화식이다.

$$
\begin{gathered}
Ap_k=w_k+\beta_kAp_{k-1} \cr
As_k=q_k+\beta_kAs_{k-1} \cr
Ar_{k+1}=w_k-\alpha_kAs_k
\end{gathered}
$$

남은 것은 $\alpha_k$ 의 분모가 $p_k^{\mathsf T}Ap_k$ 와 같다는 것이다. 공액기울기법의 A-공액성 $p_{k-1}^{\mathsf T}Ap_k=0$ 에서 다음 등식이 나온다.

$$
p_k^{\mathsf T}Ap_k=r_k^{\mathsf T}Ap_k=\delta_k+\beta_kr_k^{\mathsf T}Ap_{k-1}
$$

$Ap_{k-1}=(r_{k-1}-r_k)/\alpha_{k-1}$ 이고 잔차끼리 직교하므로 $r_k^{\mathsf T}Ap_{k-1}=-\gamma_k/\alpha_{k-1}$ 이다.

## 반복 하나의 비용

곱 하나의 시간을 $t_m$, 전역 축약 하나의 시간을 $t_r$ 이라 하고 벡터 갱신과 국소 내적의 시간을 뺀다. 세 반복의 비용은 다음 표와 같다. 벡터 수는 해 $x$ 까지 센 것이다.

| 반복 | 동기화 지점 | 곱과 축약의 겹침 | 반복 하나의 시간 | 벡터 수 | 벡터 갱신 |
| --- | --- | --- | --- | --- | --- |
| 공액기울기법 | 2 | 없음 | $t_m+2t_r$ | 4 | 3 |
| Chronopoulos–Gear | 1 | 없음 | $t_m+t_r$ | 5 | 4 |
| 파이프라인 | 1 | 있음 | $\max(t_m,t_r)$ | 7 | 6 |

공액기울기법에 대한 파이프라인 판의 시간 비는 $(t_m+2t_r)/\max(t_m,t_r)$ 이고, 이 값은 $t_m=t_r$ 일 때 가장 큰 $3$ 이다. 직관 절의 $t_m=20$, $t_r=30$ 에서는 $80/30\approx 2.7$ 이다. 프로세서가 아주 많아 $t_r$ 이 $t_m$ 보다 훨씬 크면 비는 $2$ 에 가까워진다.

## 잔차 간극

[부동소수점 산술](floating-point-arithmetic.md)에서 점화식으로 갱신한 $r_k$ 는 실제 잔차 $b-Ax_k$ 와 달라진다. 그 차 $b-Ax_k-r_k$ 를 **잔차 간극(residual gap)** 이라 한다. $r_k$ 가 $0$ 으로 가도 실제 잔차는 잔차 간극 아래로 내려가지 않으므로, 잔차 간극의 크기가 반복이 도달할 수 있는 정확도의 한계다.

공액기울기법에서 잔차 간극은 반복마다 $x$ 와 $r$ 의 갱신에서 생긴 국소 반올림 오차를 더한 것이다[^3]. 파이프라인 판에서는 $s_k$, $w_k$, $z_k$ 도 점화식으로 갱신하므로, 이 벡터들의 국소 오차가 계수 $\alpha_k$, $\beta_k$ 를 곱한 꼴로 다음 반복의 $r$ 에 들어간다. 이 오차는 반복을 거치며 계수의 곱만큼 커질 수 있고, 같은 계에서 파이프라인 판이 도달하는 정확도는 공액기울기법보다 낮다[^4].

**잔차 바꾸기(residual replacement)** 는 몇 반복마다 $r=b-Ax$, $w=Ar$, $s=Ap$, $z=As$ 를 곱으로 다시 계산해 점화식이 쌓은 오차를 지우는 방법이다. 바꾸는 반복에는 곱이 넷 더 든다[^4].

# 활용

- 분산 메모리 계산기의 큰 대칭 양정부호 계. [유한요소법](finite-element-method.md)으로 만든 강성행렬처럼 프로세서 수천 개에 나눠 푸는 계에서 쓴다. 과학 계산 라이브러리 PETSc(Portable, Extensible Toolkit for Scientific Computation)의 Krylov 풀이 모음에 잔차 바꾸기 판과 함께 들어 있다.
- 전처리와 결합. [전처리](preconditioning.md) 행렬 $M$ 을 쓰는 판에서는 $M^{-1}r_k$ 와 $M^{-1}w_k$ 를 점화식으로 갱신하고, 전처리 적용과 곱을 축약과 동시에 한다[^2]. 반복 하나의 시간은 축약 시간과, 곱과 전처리 적용을 더한 시간 가운데 긴 쪽이다.
- [다항식 전처리](polynomial-preconditioning.md)와 비교. 다항식 전처리는 곱 여러 번마다 축약을 한 번만 하도록 축약의 횟수를 줄이고, 파이프라인 판은 축약을 곱과 동시에 진행한다. 두 방법은 함께 쓸 수 있다.
- [s 단계 공액기울기법](s-step-conjugate-gradient.md)과 비교. s 단계 판은 반복 s 번의 축약을 한 번으로 묶어 축약의 횟수를 줄이고, 파이프라인 판은 반복마다 축약을 한 번 하되 곱과 동시에 진행한다.
- 비대칭 계. [GMRES](gmres.md)(generalized minimal residual method)의 Arnoldi 직교화에도 같은 방법으로 곱과 축약을 겹친 파이프라인 GMRES 가 있다[^5].

[^1]: A. T. Chronopoulos and C. W. Gear, "s-step iterative methods for symmetric linear systems", *Journal of Computational and Applied Mathematics* 25 (1989), 153–168.
[^2]: P. Ghysels and W. Vanroose, "Hiding global synchronization latency in the preconditioned Conjugate Gradient algorithm", *Parallel Computing* 40 (2014), 224–238.
[^3]: A. Greenbaum, "Estimating the attainable accuracy of recursively computed residual methods", *SIAM Journal on Matrix Analysis and Applications* 18 (1997), 535–551.
[^4]: S. Cools, E. F. Yetkin, E. Agullo, L. Giraud and W. Vanroose, "Analyzing the effect of local rounding error propagation on the maximal attainable accuracy of the pipelined Conjugate Gradient method", *SIAM Journal on Matrix Analysis and Applications* 39 (2018), 426–450.
[^5]: P. Ghysels, T. J. Ashby, K. Meerbergen and W. Vanroose, "Hiding global communication latency in the GMRES algorithm on massively parallel machines", *SIAM Journal on Scientific Computing* 35 (2013), C48–C71.

# 연관 문서

## 선수지식

- [공액기울기법](conjugate-gradient.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
