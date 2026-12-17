# 고유시스템 실현 알고리즘

# 개요

**고유시스템 실현 알고리즘(eigensystem realization algorithm, ERA)** 은 측정한 임펄스 응답으로 상태공간 모형을 만드는 방법이다. 장치를 한 번 두드리고 출력을 재면 $1, 0.52, 0.24, 0.13$ 처럼 잡음이 섞인 값이 나온다. 이웃한 값의 비가 $0.52$, $0.46$, $0.54$ 로 서로 달라서, 상태 하나짜리 모형의 계수를 한 쌍의 값만으로 정하면 어느 쌍을 고르느냐에 따라 모형이 달라진다.

ERA 는 측정값 전부를 [Hankel 행렬](hankel-matrices.md)에 넣고 [특이값 분해](singular-value-decomposition.md)로 큰 특이값만 남겨, 잡음에 덜 흔들리는 모형과 그 차수를 함께 얻는다.

# 직관

[최소 실현](minimal-realization.md) 문서의 모형 $x_{k+1}=0.5x_k+u_k$, $y_k=x_k$ 는 임펄스 응답 $1, 0.5, 0.25, 0.125$ 를 낸다. 실제로 잰 값은 잡음 때문에 $1, 0.52, 0.24, 0.13$ 이라고 하자. 측정값만 보고 모형을 다시 찾는다.

잡음이 없으면 다음 행렬의 계수가 $1$ 이고, 이것으로 상태 하나면 충분하다는 것을 안다.

$$
H_0=\begin{pmatrix}1&0.5\cr 0.5&0.25\end{pmatrix}
$$

측정값으로 만든 다음 행렬은 행렬식이 $0.24-0.52^2=-0.0304$ 라 계수가 $2$ 다.

$$
\tilde H_0=\begin{pmatrix}1&0.52\cr 0.52&0.24\end{pmatrix}
$$

계수만 보면 상태가 둘 있어야 한다. 이 상태 둘은 잡음까지 맞추는 모형을 준다.

계수 대신 특이값 분해의 특이값을 본다. $\tilde H_0$ 의 특이값은 $1.264$ 와 $0.024$ 이고, 둘째 값은 첫째 값의 $2$ 퍼센트도 안 된다. 그래서 둘째 특이값을 잡음으로 보고 버린다.

남은 첫째 특이값과 그 특이벡터 $(0.892, 0.453)$ 으로 상태 하나짜리 모형을 만들면 $A=0.501$, $B=C=1.003$ 이 나온다. 이 모형의 임펄스 응답은 $1.005, 0.504, 0.253, 0.127$ 로 참값 $1, 0.5, 0.25, 0.125$ 에 가깝다.

# 정의

## Hankel 행렬의 쌍

입력이 $m$ 개, 출력이 $p$ 개인 계의 임펄스 응답 $h_1,h_2,\dots$ 는 $p\times m$ 행렬이다. 정수 $r,s\ge 1$ 과 $k\ge 0$ 에 대해, $(i,j)$ 블록이 $h_{k+i+j-1}$ 인 $rp\times sm$ 블록 행렬을 $H_k$ 로 적는다. ERA 는 $H_0$ 과 한 칸 민 $H_1$ 을 쓴다.

직관 절은 $m=p=1$, $r=s=2$ 이고, 측정값으로 만든 $H_1$ 은 다음 행렬이다.

$$
\tilde H_1=\begin{pmatrix}0.52&0.24\cr 0.24&0.13\end{pmatrix}
$$

## 알고리즘

ERA 는 다음 순서로 실현 $(A,B,C)$ 를 만든다[^1].

1. 특이값 분해 $H_0=U\Sigma V^{\mathsf T}$ 를 구한다.
2. 차수 $n$ 을 정하고, 큰 특이값 $n$ 개의 대각행렬 $\Sigma_n$ 과 그 특이벡터를 모은 $U_n$, $V_n$ 을 남긴다.
3. 다음 세 등식으로 세 행렬을 정한다.

$$
\begin{gathered}
A=\Sigma_n^{-1/2}U_n^{\mathsf T}H_1V_n\Sigma_n^{-1/2}\cr
B=\Sigma_n^{1/2}V_n^{\mathsf T}E_m\cr
C=E_p^{\mathsf T}U_n\Sigma_n^{1/2}
\end{gathered}
$$

$E_m$ 은 단위행렬 $I_m$ 아래에 영행렬을 쌓은 $sm\times m$ 행렬이고, $E_p$ 도 같은 꼴의 $rp\times p$ 행렬이다. $B$ 는 $\Sigma_n^{1/2}V_n^{\mathsf T}$ 의 첫 $m$ 열이고, $C$ 는 $U_n\Sigma_n^{1/2}$ 의 첫 $p$ 행이다. 직접 전달 항이 있으면 $D=h_0$ 로 둔다.

직관 절에서 $n=1$, $\Sigma_1=1.264$, $U_1=V_1=(0.892,0.453)^{\mathsf T}$ 이다.

# 성질

## 정확한 자료의 복원

계 $(A,B,C)$ 의 차수가 $n$ 이고, $r$, $s$ 가 커서 가관측성 행렬 $\mathcal O_r$ 과 가제어성 행렬 $\mathcal C_s$ 의 계수가 모두 $n$ 이라 하자. 잡음 없는 $H_0$ 에 ERA 를 쓰면 원래 계와 닮음 변환으로 이어진 최소 실현이 나온다.

증명은 $H_0=\mathcal O_r\mathcal C_s$, $H_1=\mathcal O_rA\mathcal C_s$ 이고 $H_0$ 의 계수가 $n$ 이라는 데서 시작한다. 그러면 $\mathcal O'=U_n\Sigma_n^{1/2}$ 는 $\mathcal O_r$ 과 열공간이 같으므로 가역행렬 $T$ 가 있어 $\mathcal O'=\mathcal O_rT^{-1}$ 이고, $\mathcal C'=\Sigma_n^{1/2}V_n^{\mathsf T}=T\mathcal C_s$ 다. 이것을 $H_1$ 에 넣으면 ERA 의 $A$ 는 $TAT^{-1}$ 이고, 첫 블록을 읽은 $B$ 와 $C$ 는 $TB$ 와 $CT^{-1}$ 이다. 직관 절의 참값에서 $\Sigma_1=1.25$, $A=0.5$, $B=C=1$ 이 나온다.

Ho–Kalman 알고리즘은 $H_0$ 을 임의의 계수 분해로 나누고, ERA 는 그 분해를 특이값 분해로 고른다[^2].

## 균형된 실현

정확한 자료에서 ERA 의 실현은 가관측성 행렬과 가제어성 행렬이 다음 등식을 만족한다.

$$
\mathcal O_r^{\mathsf T}\mathcal O_r=\mathcal C_s\mathcal C_s^{\mathsf T}=\Sigma_n
$$

$\mathcal O_r=U_n\Sigma_n^{1/2}$ 이고 $U_n$ 의 열이 정규직교이기 때문이다. 유한 구간의 두 [Gram 행렬](gram-matrix.md)이 같은 대각행렬이므로, 이 실현은 [균형 절단](balanced-truncation.md)이 쓰는 균형 실현의 유한 구간 판본이다. 그래서 둘째 단계에서 작은 특이값을 버리는 것은 균형 절단처럼 출력에 적게 나타나는 상태를 버리는 것이다.

## 차수의 선택

측정한 행렬을 $\tilde H_0=H_0+E$ 로 쓰면 특이값마다 다음 부등식이 성립한다.

$$
\lvert\sigma_i(\tilde H_0)-\sigma_i(H_0)\rvert\le\Vert E\Vert_2
$$

참 계의 차수가 $n$ 이면 $i\gt n$ 에서 $\sigma_i(H_0)=0$ 이므로, 측정 행렬의 $n+1$ 번째부터의 특이값은 $\Vert E\Vert_2$ 이하다. $\sigma_n(H_0)\gt 2\Vert E\Vert_2$ 이면 측정 행렬의 $n$ 번째 특이값은 $\Vert E\Vert_2$ 보다 크다. 그래서 잡음의 크기 $\Vert E\Vert_2$ 를 문턱으로 두고, 문턱보다 큰 특이값의 개수를 차수로 정한다. 직관 절에서 $E$ 의 노름은 $0.0256$ 이고 측정 행렬의 특이값은 $1.264$ 와 $0.024$ 다.

## 모드 변수

출력을 $\Delta t$ 간격으로 쟀다면, $A$ 의 고윳값 $\lambda$ 마다 $\mu=(\ln\lambda)/\Delta t$ 가 연속시간 계의 극이다. $\mu=-\zeta\omega\pm i\omega\sqrt{1-\zeta^2}$ 로 쓰면 진동수 $\omega$ 와 감쇠비 $\zeta$ 가 나오고, $A$ 의 고유벡터에 $C$ 를 곱한 것이 그 진동의 모양이다. 고유시스템이라는 이름이 이 계산에서 왔다[^1].

# 활용

- 구조물의 진동 시험. 가진기로 두드린 구조물의 가속도를 재고, ERA 로 고유진동수, 감쇠비, 진동 모양을 얻는다[^1].
- 모형 축소. 큰 수치 모형의 임펄스 응답을 계산해 ERA 에 넣으면, 균형 절단에 필요한 Gram 행렬을 풀지 않고 작은 모형을 얻는다.
- 임의 입력의 자료. 임펄스 대신 운전 중의 입력과 출력 기록이 있으면 [부분공간 식별](subspace-identification.md)이 입력의 영향을 사영으로 지운 뒤 같은 이동 관계로 $A$ 를 읽는다.
- 제어 설계. 식별한 $(A,B,C)$ 로 [Luenberger 관측기](luenberger-observer.md)와 [선형 이차 조절기](linear-quadratic-regulator.md)를 설계한다.

[^1]: J.-N. Juang, R. S. Pappa, "An eigensystem realization algorithm for modal parameter identification and model reduction", *Journal of Guidance, Control, and Dynamics* 8 (1985), 620–627.

[^2]: B. L. Ho, R. E. Kalman, "Effective construction of linear state-variable models from input/output functions", *Regelungstechnik* 14 (1966), 545–548.

# 연관 문서

## 선수지식

- [최소 실현](minimal-realization.md)
- [특이값 분해](singular-value-decomposition.md)

## 더 알아보기

- [부분공간 식별](subspace-identification.md)

#linear_algebra #signal_processing #optimization
