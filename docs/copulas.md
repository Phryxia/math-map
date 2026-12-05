# 코퓰라

# 개요

**코퓰라(copula)** 는 각 좌표의 주변분포가 $\lbrack 0,1\rbrack$ 의 균등분포인 결합분포함수이고, 여러 확률변수가 함께 움직이는 방식을 주변분포와 떼어 나타낸다. 두 강의 해마다 최고 수위는 각각 수십 년의 기록으로 분포를 안다. 그런데 두 강이 같은 해에 함께 100 년 빈도의 수위를 넘을 확률은 각 강의 분포만으로 정해지지 않고, 두 수위가 얼마나 함께 오르는지에 달려 있다. 코퓰라는 각 수위를 자기 분포함수로 바꾼 값의 결합분포로 이 함께 오르는 정도를 따로 적고, 주변분포와 합쳐 결합분포를 만든다.

# 직관

첫째 강의 수위 $X$ 의 분포함수를 $F_1$, 둘째 강의 수위 $Y$ 의 분포함수를 $F_2$ 라 하고 둘 다 연속이라 한다. $U=F_1(X)$, $V=F_2(Y)$ 로 바꾸면 [균등분포](uniform-distribution.md) 문서의 확률 적분 변환에 따라 $U$ 와 $V$ 는 각각 $\lbrack 0,1\rbrack$ 의 균등분포를 따른다. 100 년 빈도의 수위를 넘는 것은 $U\gt 0.99$ 인 것이다.

두 강이 함께 넘을 확률 $P(U\gt 0.99,V\gt 0.99)$ 는 $(U,V)$ 의 결합분포에 달려 있다. 두 강이 서로 무관하면 $0.01\cdot 0.01=0.0001$ 이다. 두 강이 늘 같은 순위로 오르내려 $U=V$ 이면 $0.01$ 이다. 한 강이 높은 해에 다른 강이 늘 낮아 $V=1-U$ 이면 $0$ 이다.

세 경우 모두 각 강의 분포는 같고, 다른 것은 $(U,V)$ 의 결합분포뿐이다. 이 결합분포가 코퓰라다.

# 정의

$\lbrack 0,1\rbrack^2$ 위의 함수 $C$ 가 주변분포가 모두 $\lbrack 0,1\rbrack$ 의 균등분포인 확률변수 쌍 $(U,V)$ 의 결합분포함수일 때, 곧 다음일 때 $C$ 를 **코퓰라** 라 한다.

$$
C(u,v)=P(U\le u,\thinspace V\le v)
$$

직관 절의 세 경우는 다음 세 코퓰라다.

$$
\Pi(u,v)=uv,\qquad M(u,v)=\min(u,v),\qquad W(u,v)=\max(u+v-1,0)
$$

$\Pi$ 를 **독립 코퓰라(independence copula)**, $M$ 을 **공단조 코퓰라(comonotonic copula)**, $W$ 를 **반단조 코퓰라(countermonotonic copula)** 라 한다. 두 값이 함께 $u$ 를 넘을 확률은 $1-2u+C(u,u)$ 이고, $u=0.99$ 에서 세 코퓰라는 $0.0001$, $0.01$, $0$ 을 준다.

$d$ 개의 확률변수에 대해서도 $\lbrack 0,1\rbrack^d$ 위에서 같은 방식으로 정의한다.

# 성질

## Sklar 정리

$(X,Y)$ 의 결합분포함수가 $F$ 이고 주변분포함수가 $F_1$, $F_2$ 이면 모든 $x,y$ 에서 다음을 만족하는 코퓰라 $C$ 가 존재한다. $F_1$, $F_2$ 가 연속이면 $C$ 는 유일하다.

$$
F(x,y)=C\bigl(F_1(x),F_2(y)\bigr)
$$

거꾸로 아무 코퓰라 $C$ 와 아무 분포함수 $F_1$, $F_2$ 로 위 식을 만들면 주변분포가 $F_1$, $F_2$ 인 결합분포함수다. 이것을 **Sklar 정리(Sklar's theorem)** 라 한다.[^1]

$F_1$, $F_2$ 가 연속인 경우의 증명은 직관 절의 변환이다. $F_1$ 이 증가하므로 $\lbrace X\le x\rbrace$ 와 $\lbrace F_1(X)\le F_1(x)\rbrace$ 는 확률 $0$ 인 집합을 빼고 같고, $C$ 를 $(F_1(X),F_2(Y))$ 의 결합분포함수로 두면 $F(x,y)=C(F_1(x),F_2(y))$ 다.

## Fréchet–Hoeffding 경계

모든 코퓰라는 $W(u,v)\le C(u,v)\le M(u,v)$ 를 만족한다.

$C(u,v)=P(U\le u,V\le v)$ 는 $P(U\le u)=u$ 와 $P(V\le v)=v$ 보다 크지 않으므로 $C\le M$ 이다. 두 사건의 교집합의 확률은 $P(A)+P(B)-1$ 이상이므로 $C(u,v)\ge u+v-1$ 이고, $C\ge 0$ 과 합치면 $C\ge W$ 다. 직관 절의 $U=V$ 와 $V=1-U$ 가 두 경계를 이룬다.

## 단조 변환의 불변성

$g$, $h$ 가 순증가 함수이면 $(g(X),h(Y))$ 의 코퓰라는 $(X,Y)$ 의 코퓰라와 같다. 수위를 미터에서 로그 미터로 바꿔도 순위가 그대로이므로 $(U,V)$ 가 바뀌지 않는다.

그래서 [순위상관](rank-correlation.md)은 코퓰라만으로 정해진다. Spearman 순위상관(Spearman's rho)과 Kendall 순위상관(Kendall's tau)은 다음이다.

$$
\rho_S=12\int_0^1\int_0^1C(u,v)\thinspace du\thinspace dv-3,\qquad\tau=4\thinspace\mathbb E\lbrack C(U,V)\rbrack-1
$$

$\Pi$, $M$, $W$ 에서 $\rho_S$ 는 $0$, $1$, $-1$ 이다. 반면 Pearson 상관계수는 주변분포에도 의존하므로 코퓰라만으로 정해지지 않는다.

## 대표적인 코퓰라

[정규분포](normal-distribution.md)의 결합분포에서 나온 **Gauss 코퓰라(Gaussian copula)** 는 상관계수 $\rho$ 인 이변량 표준정규 분포함수 $\Phi_\rho$ 와 표준정규 분포함수 $\Phi$ 로 다음과 같다.

$$
C_\rho(u,v)=\Phi_\rho\bigl(\Phi^{-1}(u),\Phi^{-1}(v)\bigr)
$$

$\theta\gt 0$ 인 **Clayton 코퓰라(Clayton copula)** 는 다음이고, Kendall 순위상관이 $\theta/(\theta+2)$ 다.

$$
C_\theta(u,v)=\bigl(u^{-\theta}+v^{-\theta}-1\bigr)^{-1/\theta}
$$

[취약성 모형](frailty-models.md)에서 감마 취약성을 공유하는 두 수명의 결합 생존함수는 두 주변 생존함수를 Clayton 코퓰라에 넣은 것이다.

## 꼬리 의존

두 변수가 함께 극단값을 가질 정도를 다음 극한으로 잰다.

$$
\lambda_U=\lim_{u\to 1^-}P(V\gt u\mid U\gt u),\qquad\lambda_L=\lim_{u\to 0^+}P(V\le u\mid U\le u)
$$

$\lambda_U$ 를 위 꼬리 의존 계수(upper tail dependence coefficient), $\lambda_L$ 을 아래 꼬리 의존 계수라 한다.[^2] $M$ 은 둘 다 $1$, $\Pi$ 는 둘 다 $0$ 이다. Gauss 코퓰라는 $\rho\lt 1$ 이면 둘 다 $0$ 이어서, 상관이 커도 아주 큰 값은 거의 따로 일어난다. Clayton 코퓰라는 $C_\theta(u,u)/u=(2-u^\theta)^{-1/\theta}$ 이므로 $\lambda_L=2^{-1/\theta}$ 이고 $\lambda_U=0$ 이다.

# 활용

- 수문과 기후. 여러 지점의 강수량과 수위의 주변분포는 [극값 분포](extreme-value-distributions.md)로 맞추고, 지점 사이의 동시 발생은 코퓰라로 맞춘다.
- 금융과 보험. 여러 자산의 손실이나 여러 보험 계약의 청구액을 주변분포와 코퓰라로 따로 모형화해 합계의 꼬리 위험을 계산한다. 신용 부도 시각의 결합분포에 Gauss 코퓰라를 쓰면 꼬리 의존이 $0$ 이므로 여러 채무자의 동시 부도 확률이 꼬리 의존이 있는 코퓰라보다 작게 나온다.
- 생존 분석. 묶인 수명이나 [경쟁 위험](competing-risks.md)의 잠재 수명들 사이의 의존을 코퓰라로 둔다.
- 표본 생성. $(U,V)$ 를 코퓰라에서 뽑고 $F_1^{-1}(U)$, $F_2^{-1}(V)$ 로 바꾸면 원하는 주변분포와 의존을 가진 표본이 나온다.

[^1]: A. Sklar, "Fonctions de répartition à n dimensions et leurs marges", *Publications de l'Institut de Statistique de l'Université de Paris* 8 (1959), 229–231.
[^2]: R. B. Nelsen, *An Introduction to Copulas*, 2nd ed., Springer (2006). 코퓰라의 정의, Sklar 정리, Fréchet–Hoeffding 경계, 순위상관과 꼬리 의존.

# 연관 문서

## 선수지식

- [균등분포](uniform-distribution.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
