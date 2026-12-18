# 부분공간 식별

# 개요

**부분공간 식별(subspace identification)** 은 임의의 입력을 넣고 잰 입력과 출력의 기록으로 상태공간 모형을 만드는 방법이다. 장치를 두드려 임펄스 응답을 재기 어려울 때가 많다. 운전 중인 공정에는 평소의 입력이 계속 들어가고, 출력에는 지금 입력의 영향과 지난 상태의 영향이 섞여 나온다.

이 방법은 출력 기록을 모은 행렬에서 입력이 만든 부분을 사영으로 지운다. 남은 행렬의 열공간이 가관측성 행렬의 열공간이고, 그 열공간에서 상태 행렬을 읽는다.

# 직관

[고유시스템 실현 알고리즘](eigensystem-realization-algorithm.md)의 모형 $x_{k+1}=0.5x_k+u_k$, $y_k=x_k$ 를 쓴다. 처음 상태 $x_0=1$ 에서 입력 $1, 0, 1, 1, 0$ 을 넣으면 출력은 $1, 1.5, 0.75, 1.375, 1.6875$ 다.

연속한 두 출력을 열로 세운 행렬 $Y$ 와 같은 시각의 입력을 세운 행렬 $U$ 를 만들면 다음 두 행렬이다.

$$
\begin{gathered}
Y=\begin{pmatrix}1&1.5&0.75&1.375\cr 1.5&0.75&1.375&1.6875\end{pmatrix}\cr
U=\begin{pmatrix}1&0&1&1\cr 0&1&1&0\end{pmatrix}
\end{gathered}
$$

입력이 없으면 $y_{k+1}=0.5y_k$ 이므로 $Y$ 의 둘째 행은 첫째 행의 $0.5$ 배다. 실제 둘째 행은 $y_{k+1}=0.5y_k+u_k$ 라 열마다 비가 $1.5$, $0.5$, $1.83$, $1.23$ 으로 다르다. $Y$ 의 특이값은 $3.560$ 과 $0.761$ 로 둘 다 크다.

입력의 영향을 지우려고 $U$ 의 두 행과 직교하는 방향으로 $Y$ 의 행을 사영한다. 사영한 행렬은 다음 행렬이다.

$$
Y\Pi^\perp=\begin{pmatrix}0.2&0.775&-0.775&0.575\cr 0.1&0.3875&-0.3875&0.2875\end{pmatrix}
$$

모든 열에서 둘째 성분이 첫째 성분의 $0.5$ 배이고, 특이값은 $1.402$ 와 $0$ 이다. 열공간은 $(1,0.5)$ 가 생성하는 직선이고, 두 성분의 비 $0.5$ 가 상태 행렬 $A$ 다.

# 정의

## 자료 방정식

계를 다음 두 식으로 둔다. 상태는 $n$ 차원, 입력은 $m$ 차원, 출력은 $p$ 차원이다.

$$
\begin{gathered}
x_{k+1}=Ax_k+Bu_k\cr
y_k=Cx_k+Du_k
\end{gathered}
$$

정수 $i\ge n$ 과 $j$ 에 대해, $(r,c)$ 블록이 $u_{r+c-2}$ 인 $mi\times j$ 행렬을 $U_f$, 같은 꼴로 출력을 모은 $pi\times j$ 행렬을 $Y_f$ 라 한다. 상태를 늘어놓은 $X=(x_0,\dots,x_{j-1})$ 로 다음 **자료 방정식(data equation)** 이 성립한다.

$$
Y_f=\mathcal O_iX+T_iU_f
$$

$\mathcal O_i$ 는 $C, CA,\dots,CA^{i-1}$ 을 세로로 쌓은 확장 가관측성 행렬이다. $T_i$ 는 대각 블록이 $D$ 이고 대각 아래 $l$ 번째 블록이 $CA^{l-1}B$ 인 블록 하삼각 [Toeplitz 행렬](toeplitz-matrices.md)이다. 직관 절은 $i=2$, $j=4$ 이고 $\mathcal O_2=(1,0.5)^{\mathsf T}$ 이다.

## 사영

$U_f$ 의 행공간에 직교하는 공간 위로 내리는 사영은 다음 행렬이다.

$$
\Pi^\perp=I_j-U_f^{\mathsf T}(U_fU_f^{\mathsf T})^{-1}U_f
$$

$U_f\Pi^\perp=0$ 이므로 자료 방정식에 곱하면 $Y_f\Pi^\perp=\mathcal O_iX\Pi^\perp$ 이다.

## 알고리즘

부분공간 식별은 다음 순서로 $(A,C)$ 를 만든다[^1].

1. $Y_f\Pi^\perp$ 의 [특이값 분해](singular-value-decomposition.md) $U\Sigma V^{\mathsf T}$ 를 구한다.
2. 큰 특이값 $n$ 개를 남겨 $\hat{\mathcal O}=U_n\Sigma_n^{1/2}$ 로 둔다.
3. $C$ 는 $\hat{\mathcal O}$ 의 첫 $p$ 행이다. $\hat{\mathcal O}$ 의 마지막 $p$ 행을 뺀 것을 $\hat{\mathcal O}^{\uparrow}$, 첫 $p$ 행을 뺀 것을 $\hat{\mathcal O}^{\downarrow}$ 로 두고 최소제곱 문제를 풀어 다음 행렬을 얻는다.

$$
A=(\hat{\mathcal O}^{\uparrow})^{+}\hat{\mathcal O}^{\downarrow}
$$

위첨자 $+$ 는 [Moore–Penrose 의사역행렬](moore-penrose-pseudoinverse.md)이다. $(A,C)$ 가 정해지면 출력은 $x_0$, $B$, $D$ 에 대해 선형이므로, 셋은 출력 기록에 대한 최소제곱으로 구한다.

직관 절에서 $\hat{\mathcal O}$ 는 $(1,0.5)$ 의 배수이고 $\hat{\mathcal O}^{\uparrow}$, $\hat{\mathcal O}^{\downarrow}$ 는 그 두 성분이므로 $A=0.5$ 다.

# 성질

## 정확한 자료일 때의 복원

$(A,C)$ 가 가관측이고 다음 행렬의 행 계수가 $n+mi$ 이면, $Y_f\Pi^\perp$ 의 열공간은 $\mathcal O_i$ 의 열공간과 같고 알고리즘은 원래 계와 닮음 변환으로 이어진 $(A,C)$ 를 낸다.

$$
\begin{pmatrix}X\cr U_f\end{pmatrix}
$$

증명은 이 행렬의 행 계수가 $n+mi$ 이면 $X$ 의 행공간이 $U_f$ 의 행공간과 $0$ 에서만 만난다는 데서 시작한다. 그래서 $X\Pi^\perp$ 의 행 계수가 $n$ 이다. $i\ge n$ 에서 $\mathcal O_i$ 의 열 계수도 $n$ 이므로 $\mathcal O_iX\Pi^\perp$ 의 열공간은 $\mathcal O_i$ 의 열공간이다. 그러면 가역행렬 $T$ 가 있어 $\hat{\mathcal O}=\mathcal O_iT$ 이고, $\mathcal O_i$ 의 이동 관계 $\mathcal O_i^{\uparrow}A=\mathcal O_i^{\downarrow}$ 에서 알고리즘의 $A$ 는 $T^{-1}AT$, $C$ 는 $CT$ 다.

계수 조건이 성립하려면 입력이 충분히 여러 방향으로 바뀌어야 한다. 입력이 상수이면 $U_f$ 의 행들이 같아 $mi\ge 2$ 일 때 조건이 깨진다.

## 잡음이 있는 자료와 N4SID

출력에 잡음이 섞이면 $Y_f\Pi^\perp$ 에 잡음의 사영이 더해져 열공간이 어긋난다. N4SID(numerical algorithms for subspace state space system identification)는 미래 출력 $Y_f$ 를 과거 입력과 과거 출력을 쌓은 행렬 $W_p$ 의 행공간으로 $U_f$ 를 따라 비스듬히 사영한 행렬을 특이값 분해한다[^2]. 과거 자료는 미래 잡음과 상관이 없으므로, $j\to\infty$ 에서 이 사영은 $\mathcal O_i$ 에 [Kalman 필터](kalman-filter.md)의 상태 추정값을 곱한 꼴이 되고 그 열공간은 $\mathcal O_i$ 의 열공간이다. 과정 잡음과 측정 잡음이 백색이고 입력이 잡음과 독립이면, $j\to\infty$ 에서 N4SID 의 추정은 닮음 변환을 빼고 참 계로 수렴한다[^2].

## 고유시스템 실현 알고리즘과 비교

입력이 $k=0$ 에서만 $1$ 인 임펄스이고 처음 상태가 $0$ 이면 출력이 임펄스 응답이고, 자료 방정식의 $Y_f$ 에서 입력을 지운 부분은 [고유시스템 실현 알고리즘](eigensystem-realization-algorithm.md)의 [Hankel 행렬](hankel-matrices.md)과 같은 열공간을 갖는다. 두 방법은 같은 열공간에서 같은 이동 관계로 $A$ 를 읽고, 부분공간 식별은 입력을 임펄스로 제한하지 않는다.

# 활용

- 공정 제어. 운전 중의 입력과 출력 기록으로 다입력 다출력 모형을 만들어 [모형 예측 제어](model-predictive-control.md)의 예측 모형으로 쓴다.
- 구조물 진동 시험. 가진기 입력과 가속도 출력으로 고유진동수와 감쇠비를 구한다. 외부 하중만 있고 입력을 재지 못할 때는 출력만 쓰는 확률적 부분공간 식별(stochastic subspace identification)을 쓴다[^3].
- 차수 결정. 특이값이 갑자기 작아지는 곳에서 모형의 차수를 고른다. 판정은 고유시스템 실현 알고리즘의 차수 선택과 같다.

[^1]: M. Verhaegen, P. Dewilde, "Subspace model identification Part 1. The output-error state-space model identification class of algorithms", *International Journal of Control* 56 (1992), 1187–1210.

[^2]: P. Van Overschee, B. De Moor, "N4SID: Subspace algorithms for the identification of combined deterministic-stochastic systems", *Automatica* 30 (1994), 75–93.

[^3]: P. Van Overschee, B. De Moor, *Subspace Identification for Linear Systems*, Kluwer (1996).

# 연관 문서

## 선수지식

- [고유시스템 실현 알고리즘](eigensystem-realization-algorithm.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #signal_processing #statistics
