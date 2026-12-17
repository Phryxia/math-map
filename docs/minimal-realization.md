# 최소 실현

# 개요

**최소 실현(minimal realization)** 은 주어진 입력–출력 관계를 내는 상태공간 모형 가운데 상태의 개수가 가장 적은 것이다. 상태가 둘인 모형을 세웠는데, 같은 입력에 언제나 같은 출력을 내는 상태 하나짜리 모형이 따로 있을 수 있다. 최소 실현은 남는 상태가 입력으로 움직일 수 없거나 출력에 나타나지 않는 상태라는 것을 보이고, 그런 상태를 지워 가장 작은 모형을 얻는다.

# 직관

상태가 둘인 다음 이산시간 모형을 본다.

$$
\begin{gathered}
x_{k+1}=\begin{pmatrix}0.5&0\cr 0&0.2\end{pmatrix}x_k+\begin{pmatrix}1\cr 1\end{pmatrix}u_k \cr
y_k=\begin{pmatrix}1&0\end{pmatrix}x_k
\end{gathered}
$$

입력이 시각 $0$ 에 $1$ 이고 그 뒤로 $0$ 이면 출력은 $y_1=1$, $y_2=0.5$, $y_3=0.25$ 로 매번 절반이 된다. 둘째 상태는 입력으로 움직이지만 출력 행렬이 그 성분에 $0$ 을 곱하므로 출력에 한 번도 나타나지 않는다.

둘째 상태를 지운 모형 $x_{k+1}=0.5x_k+u_k$, $y_k=x_k$ 는 같은 출력 $1,0.5,0.25,\dots$ 을 낸다. 모든 입력이 시각마다 이런 펄스의 합이므로 두 모형은 어떤 입력에도 같은 출력을 낸다.

필요한 상태의 수는 출력 수열만으로도 알 수 있다. 다음 행렬의 $(i,j)$ 성분은 $y_{i+j-1}$ 이다.

$$
\begin{pmatrix}1&0.5&0.25\cr 0.5&0.25&0.125\cr 0.25&0.125&0.0625\end{pmatrix}
$$

모든 행이 첫 행의 상수배이므로 계수가 $1$ 이고, 상태 하나로 충분하다.

# 정의

## 실현

행렬 $A\in\mathbb R^{n\times n}$, $B\in\mathbb R^{n\times m}$, $C\in\mathbb R^{p\times n}$, $D\in\mathbb R^{p\times m}$ 로 된 계 $x_{k+1}=Ax_k+Bu_k$, $y_k=Cx_k+Du_k$ 의 **임펄스 응답(impulse response)** 은 다음 행렬의 수열이다.

$$
\begin{gathered}
h_0=D \cr
h_k=CA^{k-1}B
\end{gathered}
$$

둘째 식은 $k\ge 1$ 에서 성립한다. 주어진 수열 $h_0,h_1,\dots$ 에 대해 이 식을 만족하는 $(A,B,C,D)$ 를 그 수열의 **실현(realization)** 이라 하고, $n$ 을 실현의 차수라 한다. 수열의 실현 가운데 차수가 가장 작은 것을 **최소 실현** 이라 한다.

직관 절의 두 모형은 모두 $h_k=0.5^{k-1}$ 의 실현이고, 차수는 $2$ 와 $1$ 이다. [전달 함수](transfer-functions.md) $G(z)$ 를 $k\ge 0$ 에 걸친 $h_kz^{-k}$ 들의 합으로 쓰면 두 모형 모두 다음 식이 나온다.

$$
G(z)=\frac{z-0.2}{(z-0.5)(z-0.2)}=\frac{1}{z-0.5}
$$

## Hankel 행렬

수열 $h_1,h_2,\dots$ 의 [Hankel 행렬](hankel-matrices.md)은 $(i,j)$ 블록이 $h_{i+j-1}$ 인 무한 블록 행렬 $\mathcal H$ 다. 직관 절의 표는 그 왼쪽 위 $3\times 3$ 부분이다.

# 성질

## 가제어성과 가관측성

실현 $(A,B,C,D)$ 가 최소인 것은 $(A,B)$ 가 [가제어](controllability.md)이고 $(A,C)$ 가 가관측인 것과 동치다[^1].

증명은 가제어성 행렬 $\mathcal C=(B\ AB\ \cdots\ A^{n-1}B)$ 와 가관측성 행렬 $\mathcal O$ 를 쓰는 데서 시작한다. 그러면 Hankel 행렬의 왼쪽 위 부분은 $\mathcal O\mathcal C$ 다. 두 조건이 성립하면 $\mathcal O$ 와 $\mathcal C$ 의 계수가 $n$ 이므로 $\mathcal O\mathcal C$ 의 계수가 $n$ 이다. 차수 $r$ 인 다른 실현도 같은 Hankel 행렬을 $\mathcal O'\mathcal C'$ 으로 주므로 계수가 $r$ 이하이고, $r\ge n$ 이다.

거꾸로 $(A,B)$ 가 가제어가 아니면 $\mathcal C$ 의 열공간은 $A$ 가 보존하고 $B$ 의 열을 포함하는 진부분공간이다. 상태를 그 부분공간으로 제한해도 $h_k$ 가 바뀌지 않으므로 차수가 작은 실현이 생긴다. 가관측이 아닐 때는 $\mathcal O$ 의 영공간으로 나눈 몫공간에서 같은 일을 한다. 직관 절의 모형은 $\mathcal O$ 의 행이 $(1,0)$, $(0.5,0)$ 이라 가관측이 아니다.

## Hankel 계수

수열이 유한 차수의 실현을 가지는 것은 Hankel 행렬의 계수가 유한한 것과 동치이고, 그때 최소 실현의 차수는 그 계수와 같다. Ho 와 Kalman 은 Hankel 행렬을 계수만큼의 열을 가진 두 행렬의 곱 $\mathcal O\mathcal C$ 로 분해하고 한 칸 민 Hankel 행렬에서 $A$ 를 읽어 최소 실현을 만드는 알고리즘을 주었다[^2].

## 유일성

같은 수열의 두 최소 실현 $(A,B,C,D)$ 와 $(A',B',C',D)$ 는 닮음 변환으로 이어진다. 곧 가역행렬 $T$ 가 하나 있어 다음 세 식이 성립한다.

$$
\begin{gathered}
A'=TAT^{-1} \cr
B'=TB \cr
C'=CT^{-1}
\end{gathered}
$$

증명은 두 실현의 가관측성 행렬과 가제어성 행렬이 $\mathcal O\mathcal C=\mathcal O'\mathcal C'$ 를 만족하고 모두 계수가 $n$ 이라는 데서 시작한다. $T=(\mathcal O'^{\mathsf T}\mathcal O')^{-1}\mathcal O'^{\mathsf T}\mathcal O$ 로 두면 $\mathcal O'T=\mathcal O$ 이고, 이것에서 세 식이 나온다.

## Kalman 분해

임의의 실현은 상태 좌표를 바꾸어 네 부분으로 나눌 수 있다. 가제어이고 가관측인 부분, 가제어이지만 가관측이 아닌 부분, 가제어가 아니지만 가관측인 부분, 둘 다 아닌 부분이다[^1]. 임펄스 응답은 첫째 부분만으로 정해지고, 첫째 부분이 최소 실현이다. 직관 절의 모형에서 첫째 부분은 첫째 상태이고, 둘째 상태는 가제어이지만 가관측이 아닌 부분이다.

## 극과 영점의 소거

입력과 출력이 하나씩이면, 전달 함수를 기약분수 $q(z)/p(z)$ 로 썼을 때 최소 실현의 차수는 $p$ 의 차수다. 차수 $n$ 의 실현에서 $\det(zI-A)$ 가 분자와 공통인수를 가지면 그 실현은 최소가 아니다. 직관 절에서 $z-0.2$ 가 소거되고, 소거된 극 $0.2$ 가 지운 상태의 고윳값이다.

# 활용

- [균형 절단](balanced-truncation.md). 최소 실현은 출력에 전혀 나타나지 않는 상태를 지우고, 균형 절단은 출력에 조금만 나타나는 상태까지 지워 차수를 더 줄인다.
- 계 식별. 측정한 임펄스 응답으로 Hankel 행렬을 만들고 특이값 분해로 계수를 정해 모형의 차수와 행렬을 얻는다. 이 방법이 [고유시스템 실현 알고리즘](eigensystem-realization-algorithm.md)이다.
- 숨은 불안정. 전달 함수에서 소거된 극이 단위원 밖에 있으면, 입력–출력은 안정해 보여도 지운 상태가 커진다. [Luenberger 관측기](luenberger-observer.md)와 되먹임 설계는 이 상태가 검출 가능하고 안정화 가능한지 따로 확인한다.

[^1]: R. E. Kalman, "Mathematical description of linear dynamical systems", *SIAM Journal on Control* 1 (1963), 152–192.
[^2]: B. L. Ho, R. E. Kalman, "Effective construction of linear state-variable models from input/output functions", *Regelungstechnik* 14 (1966), 545–548.

# 연관 문서

## 선수지식

- [가제어성](controllability.md)

## 더 알아보기

- [고유시스템 실현 알고리즘](eigensystem-realization-algorithm.md)

#linear_algebra #signal_processing #optimization
