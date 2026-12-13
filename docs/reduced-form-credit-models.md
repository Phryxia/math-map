# 부도 강도 모형

# 개요

**부도 강도 모형(reduced-form credit model)** 은 회사의 부도를 자산 가치에서 유도하지 않고, 짧은 시간마다 일정한 비율로 갑자기 일어나는 사건으로 두는 신용 위험 모형이다. 회사가 1 년에 평균 $0.02$ 번의 비율로 부도나면, 한 달 안에 부도날 확률은 약 $0.02/12$ 다. 이 확률은 회사가 아무리 건전해 보여도 $0$ 이 아니다.

[Merton 신용 위험 모형](merton-credit-model.md)은 자산이 연속으로 움직여 만기가 짧은 회사채의 신용 스프레드가 $0$ 으로 가지만, 실제 회사채는 만기가 짧아도 스프레드가 양수다. 부도 강도 모형은 부도를 [Poisson 과정](poisson-process.md)의 첫 도약으로 두어, 회사채를 금리에 부도 강도를 더한 할인율로 할인한 값으로 계산한다.

# 직관

부도 강도가 연 $0.02$ 로 일정하고 무위험 금리는 연속 복리 연 $0.05$ 다. 부도 시각은 평균 $1/0.02=50$ 년인 지수분포를 따르므로 1 년 안에 부도나지 않을 확률은 $e^{-0.02}$ 이다. 부도 때 아무것도 돌려받지 못하는 1 년 만기 회사채의 값은 원금 $1$ 을 할인하고 생존 확률을 곱한 값이다.

$$
e^{-0.05}\times e^{-0.02}=e^{-0.07}
$$

금리 $0.05$ 와 부도 강도 $0.02$ 를 더한 $0.07$ 로 할인한 것과 같고, 신용 스프레드는 연 $0.02$ 다.

만기를 3 개월로 줄여도 생존 확률은 $e^{-0.02\times 0.25}$ 이어서 연 이율로 바꾼 스프레드는 여전히 $0.02$ 다. 부도 때 채권 가치의 $0.4$ 를 돌려받으면 잃는 몫이 $0.6$ 이다. 짧은 시간 $dt$ 동안 확률 $0.02\thinspace dt$ 로 가치의 $0.6$ 을 잃으므로, 평균 손실률은 연 $0.6\times 0.02=0.012$ 이고 스프레드도 $0.012$ 다.

# 정의

## 부도 시각과 강도

음이 아닌 적합 과정 $\lambda_t$ 와, 그것과 독립인 평균 $1$ 의 지수분포 확률변수 $E$ 로 부도 시각을 다음과 같이 정한다. 강도를 시간에 따라 쌓은 양이 무작위 문턱 $E$ 를 처음 넘는 시각이다.

$$
\tau=\inf\Bigl\lbrace t:\int_0^t\lambda_s\thinspace ds\ge E\Bigr\rbrace
$$

$\lambda_t$ 를 **부도 강도(default intensity)** 라 한다. $\lambda$ 가 상수이면 $\tau=E/\lambda$ 이고, 이것은 비율 $\lambda$ 인 Poisson 과정의 첫 도약 시각과 분포가 같다. 직관 절의 예는 $\lambda=0.02$ 다.

## 생존 확률

부도 강도의 경로가 주어지면, 시각 $t$ 까지 부도나지 않는 것은 문턱 $E$ 가 쌓인 양보다 큰 것이다.

$$
\begin{aligned}
P\Bigl(\tau\gt t\Bigm\vert\lambda\Bigr)
&=P\Bigl(E\gt\int_0^t\lambda_s\thinspace ds\Bigr)\cr
&=\exp\Bigl(-\int_0^t\lambda_s\thinspace ds\Bigr)
\end{aligned}
$$

강도의 경로에 대해 평균을 내면 다음이 성립한다.

$$
P(\tau\gt t)=E\Bigl\lbrack\exp\Bigl(-\int_0^t\lambda_s\thinspace ds\Bigr)\Bigr\rbrack
$$

직관 절의 예는 $P(\tau\gt 1)=e^{-0.02}\approx 0.980$ 이다.

# 성질

## 부도 때 회수가 없는 채권

부도가 없으면 만기 $T$ 에 $1$ 을 주고 부도나면 $0$ 을 주는 채권의 가격은 다음과 같다.[^1] $r_s$ 는 무위험 단기 금리다.

$$
\bar P(0,T)=E\Bigl\lbrack\exp\Bigl(-\int_0^T(r_s+\lambda_s)\thinspace ds\Bigr)\Bigr\rbrack
$$

금리와 강도의 경로에 조건을 걸고 부도 시각에 대해 먼저 평균을 내면, 생존 여부의 지시함수가 생존 확률로 바뀐다.

$$
\begin{aligned}
&E\Bigl\lbrack e^{-\int_0^Tr_s\thinspace ds}\thinspace\mathbf 1\lbrace\tau\gt T\rbrace\Bigm\vert r,\lambda\Bigr\rbrack\cr
&=e^{-\int_0^Tr_s\thinspace ds}\thinspace e^{-\int_0^T\lambda_s\thinspace ds}
\end{aligned}
$$

무위험 채권의 가격 공식에서 금리 $r$ 를 $r+\lambda$ 로 바꾼 꼴이어서, [Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md) 같은 금리 모형을 부도 강도에 그대로 쓴다.

## 회수가 있는 채권

부도 직전 채권 가치의 비율 $1-L$ 을 회수한다고 놓으면 채권 가격은 할인율 $r+L\lambda$ 로 할인한 값이다.[^2] 직관 절에서 본 대로, 짧은 시간마다 확률 $\lambda\thinspace dt$ 로 가치의 $L$ 을 잃는 것이 할인율을 $L\lambda$ 만큼 올리는 것과 같기 때문이다. 이것을 Duffie–Singleton 공식(Duffie–Singleton formula)이라 한다. 직관 절에서 $L=0.6$ 이면 할인율이 $0.05+0.6\times 0.02=0.062$ 이고 스프레드가 $0.012$ 다.

## 짧은 만기의 스프레드

강도가 유계이고 연속이면 $T\to 0$ 일 때 회수가 없는 채권의 스프레드가 $\lambda_0$ 으로 간다. Merton 신용 위험 모형에서 스프레드가 $0$ 으로 가는 것과 다르다. 부도가 자산 가치의 연속 경로가 아니라 예고 없는 도약이어서 생기는 차이다.

# 활용

- 신용부도스왑(credit default swap, CDS). 보호 매수자는 정기적으로 수수료를 내고 부도 때 손실을 받는다. 강도가 상수이면 공정 수수료율이 약 $L\lambda$ 이고, 시장의 CDS 수수료에서 부도 강도를 읽는다.
- 상대방 위험. [신용 가치 조정](credit-valuation-adjustment.md)의 부도 확률을 시장 수수료에서 읽은 강도로 정한다.
- 여러 회사의 부도. 각 회사의 강도를 공통 요인에 의존하게 두거나 부도 시각을 [코퓰라](copulas.md)로 묶어 함께 일어나는 부도를 모형화한다.
- 생존 분석과의 대응. 부도 강도는 생존 분석의 위험률(hazard rate)과 같은 양이고, [Cox 비례위험 모형](cox-proportional-hazards.md)처럼 설명 변수로 강도를 추정한다.

[^1]: David Lando, "On Cox processes and credit risky securities", *Review of Derivatives Research* 2 (1998), 99–120.
[^2]: Darrell Duffie and Kenneth J. Singleton, "Modeling term structures of defaultable bonds", *Review of Financial Studies* 12 (1999), 687–720.

# 연관 문서

## 선수지식

- [Poisson 과정](poisson-process.md)
- [Merton 신용 위험 모형](merton-credit-model.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
