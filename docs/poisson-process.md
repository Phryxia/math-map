# Poisson 과정

# 개요

**Poisson 과정(Poisson process)** 은 사건이 서로 무관하게 일정한 평균 빈도로 일어나는 시각들을 나타내는 확률 모형이다. 고객센터에 시간당 평균 $30$ 통의 전화가 걸려 온다면, 어떤 $10$ 분 동안 한 통도 오지 않을 확률이나 다음 전화까지 기다릴 시간이 궁금해진다. 전화들이 서로 독립이고 빈도가 시각에 따라 변하지 않는다고 놓으면, $10$ 분 동안 오는 전화 수는 평균 $5$ 인 [Poisson 분포](poisson-distribution.md)를 따른다. Poisson 과정은 이 가정만으로 구간마다의 사건 수와 사건 사이의 대기 시간 분포를 모두 정한다.

# 직관

$[0,t]$ 를 $n$ 등분하고 각 칸에서 확률 $\lambda t/n$ 로 독립하게 사건이 일어난다고 하자. 사건 수는 [이항분포](binomial-distribution.md) $\mathrm{B}(n,\lambda t/n)$ 을 따르고, $n\to\infty$ 에서 평균 $\lambda t$ 를 유지한 채 [Poisson 분포](poisson-distribution.md)로 수렴한다. 무한히 잘게 쪼갠 동전 던지기의 극한이 이 과정이다.

# 정의

시각 $t$ 까지 일어난 사건의 수를 세는 과정을 계수과정(counting process)이라 한다. 계수과정 $(N_t)\_{t\ge0}$ 이 세기(intensity) $\lambda\gt 0$ 의 **Poisson 과정** 이라는 것은 다음 세 조건을 만족한다는 뜻이다.

- $N_0=0$ 이고 경로가 오른쪽 연속인 비감소 정수값 함수다.
- 겹치지 않는 구간 위의 증분이 독립이다.
- 증분의 분포가 구간의 길이에만 의존하고 다음을 따른다.

$$
\Pr[N_{t+s}-N_s=k]=e^{-\lambda t}\frac{(\lambda t)^k}{k!},\qquad k=0,1,2,\dots
$$

세기 $\lambda=2$ (한 시간에 평균 $2$ 건) 이면 한 시간 동안 사건이 없을 확률은 $e^{-2}\approx 0.135$ 이고, 30 분 동안 정확히 한 건일 확률은 $e^{-1}\cdot 1\approx 0.368$ 이다.

## 사건 시각과 간격

$k$ 번째 사건이 일어나는 시각을 $S_k$ 라 하고 $S_0=0$, 간격을 $T_k=S_k-S_{k-1}$ 이라 둔다. $S_1=0.3$, $S_2=1.1$ 이면 $T_1=0.3$, $T_2=0.8$ 이다.

# 성질

## 대기시간 표현

Poisson 과정의 간격 $T_k$ 들은 독립이고 각각 평균 $1/\lambda$ 의 [지수분포](exponential-distribution.md)를 따른다. 역으로 독립 지수분포 간격으로 정의한 계수과정은 위 세 조건을 만족한다. 지수분포의 무기억성이 독립증분에 대응한다.

$$
\Pr[T\gt t+s\mid T\gt s]=\Pr[T\gt t]=e^{-\lambda t}
$$

$S_n$ 은 [감마분포](gamma-distribution.md) $\Gamma(n,\lambda)$ 를 따르고, $\lbrace N_t\ge n\rbrace=\lbrace S_n\le t\rbrace$ 라는 관계가 두 표현을 잇는다.

## 조건부 균등분포

$N_t=n$ 이라는 조건 아래에서 사건 시각 $(S_1,\dots,S_n)$ 의 분포는 $[0,t]$ 위의 독립 [균등분포](uniform-distribution.md) $n$ 개를 크기순으로 정렬한 것과 같다. 세기가 일정한 Poisson 과정에 시간 방향의 구조가 없다는 뜻이고, 표본 생성에도 이 성질을 쓴다.

## 중첩과 세분

세기 $\lambda_1$ 과 $\lambda_2$ 의 독립 Poisson 과정을 합치면 세기 $\lambda_1+\lambda_2$ 의 Poisson 과정이다. 거꾸로 각 사건을 확률 $p$ 로 독립하게 표시하면, 표시된 과정과 표시되지 않은 과정이 각각 세기 $\lambda p$ 와 $\lambda(1-p)$ 의 Poisson 과정이고 서로 독립이다.

## Markov 성질

$(N_t)$ 는 상태공간 $\lbrace 0,1,2,\dots\rbrace$ 위의 [연속시간 Markov 연쇄](continuous-time-markov-chains.md)이고, $i$ 에서 $i+1$ 로만 세기 $\lambda$ 로 뛴다. 일반적인 연속시간 Markov 연쇄는 상태마다 다른 세기와 뜀 분포를 허용한 것이다.

## 비동차 과정과 공간 확장

세기를 함수 $\lambda(t)$ 로 두면 $N_t$ 의 평균이 $\int_0^t\lambda(u)\thinspace du$ 인 비동차 Poisson 과정이 된다. 시간 축 대신 일반 측도공간 $(E,\mu)$ 를 쓰면 Poisson 점과정이 되고, 서로소 집합 위의 계수가 독립이며 $A$ 위의 계수가 평균 $\mu(A)$ 의 Poisson 분포를 따른다.

# 활용

## 대기행렬

도착이 Poisson 과정이고 서비스 시간이 지수분포인 M/M/1 [대기행렬](queues.md)은 [출생사망 과정](birth-death-process.md)이 되어 정상분포가 [기하분포](geometric-distribution.md)로 풀린다. 도착률과 서비스율의 비가 1 을 넘으면 대기열이 발산한다.

## 희박한 사건의 근사

시행 수가 크고 성공확률이 작은 이항분포를 Poisson 분포로 바꾸는 근사가 이 과정의 유한 판본이다. 오차 한계는 Stein–Chen 방법으로 나온다.

## 점과정 모형

지진의 여진, 신경세포의 발화, 문헌의 인용을 모형화할 때 Poisson 과정을 기준선으로 삼고, 실제 자료가 보이는 뭉침이나 반발을 세기의 변조나 [결정점과정](determinantal-point-process.md)으로 설명한다.

# 연관 문서

## 선수지식

- [Markov 연쇄](markov-chains.md)
- [Poisson 분포](poisson-distribution.md)
- [지수분포](exponential-distribution.md)

## 더 알아보기

### 일반화

- [출생사망 과정](birth-death-process.md)
- [재생 과정](renewal-process.md)
- [복합 Poisson 과정](compound-poisson-process.md)
- [Lévy 과정](levy-processes.md)
- [완전 무작위 측도](completely-random-measures.md)

### 금융에서의 쓰임

- [부도 강도 모형](reduced-form-credit-models.md)

#probability #statistics
