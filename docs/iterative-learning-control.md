# 반복 학습 제어

# 개요

**반복 학습 제어(iterative learning control, ILC)** 는 같은 작업을 여러 번 되풀이하는 계에서, 지난 시행의 추종 오차를 다음 시행의 입력에 더해 시행마다 오차를 줄이는 방법이다. 공장의 로봇 팔이 같은 궤적을 하루에 수천 번 그리는데 되먹임 제어기만 쓰면 매 시행 같은 시각에 같은 오차가 난다. 이 방법은 시행 하나가 끝난 뒤 시각별 오차를 기억해 두고, 다음 시행의 입력을 그만큼 미리 고쳐 넣는다.

# 직관

이산시간 계에서 시각 $t$ 의 입력이 다음 시각부터 출력에 남는다. 입력 $u(0),u(1),u(2)$ 에 대한 출력 $y(1),y(2),y(3)$ 은 다음과 같다.

$$
\begin{pmatrix}y(1)\cr y(2)\cr y(3)\end{pmatrix}=\begin{pmatrix}1&0&0\cr 0.5&1&0\cr 0.25&0.5&1\end{pmatrix}\begin{pmatrix}u(0)\cr u(1)\cr u(2)\end{pmatrix}
$$

목표는 세 시각 모두 출력 $1$ 이다. 이 행렬을 모른다고 하고, 시행 $j$ 의 오차 $e_j(t)=1-y_j(t)$ 로 입력을 다음과 같이 고친다.

$$
u_{j+1}(t)=u_j(t)+e_j(t+1)
$$

| 시행 | 입력 | 출력 | 오차 |
| --- | --- | --- | --- |
| 0 | 0, 0, 0 | 0, 0, 0 | 1, 1, 1 |
| 1 | 1, 1, 1 | 1, 1.5, 1.75 | 0, −0.5, −0.75 |
| 2 | 1, 0.5, 0.25 | 1, 1, 0.75 | 0, 0, 0.25 |
| 3 | 1, 0.5, 0.5 | 1, 1, 1 | 0, 0, 0 |

시행마다 앞쪽 시각의 오차가 하나씩 $0$ 이 되고, 세 번째 시행 뒤에는 오차가 없다. 행렬을 몰라도 오차만으로 입력이 맞춰졌다.

# 정의

## 들어 올린 계

시행 하나의 길이가 $N$ 인 이산시간 선형계 $x(t+1)=Ax(t)+Bu(t)$, $y(t)=Cx(t)$ 가 시행마다 같은 처음 상태 $x(0)=0$ 에서 시작한다. 입력과 출력을 시행 단위의 벡터 $u=(u(0),\dots,u(N-1))$, $y=(y(1),\dots,y(N))$ 로 모으면 $y=Pu$ 이고, 행렬 $P$ 의 성분은 다음과 같다.

$$
P_{ts}=\begin{cases}CA^{t-s-1}B&(s\lt t)\cr 0&(s\ge t)\end{cases}
$$

$P$ 는 대각선이 $CB$ 인 아래 삼각 [Toeplitz 행렬](toeplitz-matrices.md)이고, 이 꼴을 **들어 올린 계(lifted system)** 라 한다. 직관 절은 $A=0.5$, $B=C=1$, $N=3$ 이다.

## 학습 법칙

목표 출력 $r$ 과 시행 $j$ 의 오차 $e_j=r-y_j$ 에 대해, 행렬 $L$ 로 입력을 고치는 다음 갱신을 **반복 학습 제어** 라 한다.

$$
u_{j+1}=u_j+Le_j
$$

$L=\gamma I$ 인 꼴을 **Arimoto 형 학습 법칙(Arimoto-type learning law)** 이라 한다[^1]. 직관 절은 $\gamma=1$ 이다.

# 성질

## 오차의 전파

$e_{j+1}=r-Pu_{j+1}=e_j-PLe_j$ 이므로 다음이 성립한다.

$$
e_{j+1}=(I-PL)e_j
$$

시행이 거듭될 때 오차가 $0$ 으로 가는 것은 $I-PL$ 의 스펙트럼 반지름(spectral radius), 곧 고윳값의 절댓값 가운데 가장 큰 것이 $1$ 보다 작은 것과 동치다.

## Arimoto 조건

$L=\gamma I$ 이면 $I-\gamma P$ 는 대각선이 모두 $1-\gamma CB$ 인 아래 삼각행렬이므로 고윳값이 $1-\gamma CB$ 하나뿐이다. 그래서 오차가 $0$ 으로 가는 것은 다음과 동치다.

$$
\lvert 1-\gamma CB\rvert\lt 1
$$

이 조건은 $A$ 와 상관없다. $\gamma CB=1$ 이면 $I-\gamma P$ 가 멱영이라 $N$ 번 시행 안에 오차가 정확히 $0$ 이 되고, 직관 절이 이 경우다.

## 과도 증가

스펙트럼 반지름 조건은 오차가 결국 $0$ 이 된다는 것만 보장하고, 그 전에 오차가 커지지 않는다는 것은 보장하지 않는다. $A$ 의 고윳값이 $1$ 에 가깝고 $N$ 이 크면 $I-\gamma P$ 의 아래쪽 성분이 커서, 오차의 크기가 시행마다 크게 늘었다가 줄 수 있다. 노름 조건 $\lVert I-PL\rVert\lt 1$ 을 만족하게 $L$ 을 고르면 오차의 크기가 시행마다 줄어든다. $P$ 를 안다면 $L=P^{-1}$ 이 한 번의 시행으로 오차를 없앤다.

## 노름 최적 학습 법칙

다음 시행의 오차를 줄이되 입력을 크게 바꾸지 않도록, 다음 값을 최소로 하는 $u_{j+1}$ 을 고른다[^2].

$$
\lVert e_{j+1}\rVert^2+\lVert u_{j+1}-u_j\rVert^2
$$

$e_{j+1}=e_j-P(u_{j+1}-u_j)$ 를 넣고 최소화하면 $u_{j+1}-u_j=(I+P^{\mathsf T}P)^{-1}P^{\mathsf T}e_j$ 이고, 오차는 다음을 따른다.

$$
e_{j+1}=(I+PP^{\mathsf T})^{-1}e_j
$$

$I+PP^{\mathsf T}$ 의 고윳값이 모두 $1$ 보다 크므로, $e_j\ne 0$ 이면 모든 $P$ 에서 $\lVert e_{j+1}\rVert\lt\lVert e_j\rVert$ 다. 직관 절의 $P$ 와 처음 오차 $(1,1,1)$ 에서 오차의 노름은 $1.732$, $0.572$, $0.207$, $0.090$ 으로 준다.

# 활용

- 로봇 팔과 공작 기계. 같은 궤적을 되풀이하는 작업에서 마찰과 관성 모형의 오차가 만드는 추종 오차를 줄인다.
- 반도체 노광 장비와 디스크 구동기. 웨이퍼 위치와 헤드 위치의 같은 꼴 오차를 시행마다 지운다.
- [PID 제어](pid-control.md)(proportional–integral–derivative control)와 결합. 되먹임 제어기는 시행 안의 외란을 줄이고, 학습 법칙은 시행마다 되풀이되는 오차를 앞먹임 입력으로 지운다.
- [내부 모형 원리](internal-model-principle.md)와 견주기. 주기가 정해진 목표와 외란을 지우는 [반복 제어](repetitive-control.md)(repetitive control)는 제어기 안에 주기 $N$ 의 지연 고리를 두고, 반복 학습 제어는 시행 사이에 처음 상태를 되돌린다.

[^1]: S. Arimoto, S. Kawamura, F. Miyazaki, "Bettering operation of robots by learning", *Journal of Robotic Systems* 1 (1984), 123–140.
[^2]: N. Amann, D. H. Owens, E. Rogers, "Iterative learning control for discrete-time systems with exponential rate of convergence", *IEE Proceedings – Control Theory and Applications* 143 (1996), 217–224.

# 연관 문서

## 선수지식

- [PID 제어](pid-control.md)

## 더 알아보기

- [반복 제어](repetitive-control.md)

#optimization #linear_algebra
