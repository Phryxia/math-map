# Shannon 엔트로피

# 개요

**Shannon 엔트로피(Shannon entropy)** 는 확률분포를 따르는 결과를 미리 알기 어려운 정도를 하나의 수로 나타낸 것이다. 공정한 동전을 던진 결과를 $0$ 과 $1$ 로 알려 주려면 한 번에 $1$ 비트가 든다. 앞면이 나올 확률이 $0.9$ 인 동전이면 결과 여러 개를 묶어 짧은 부호로 적을 수 있어 한 번에 $1$ 비트보다 적게 든다. 엔트로피는 확률들로 이 평균 비트 수의 하한을 계산하고, 이 동전에서는 약 $0.47$ 비트다.

# 직관

예/아니오 질문 하나가 답 하나를 주면 그것이 1 비트다. 결과가 네 가지이고 확률이 같으면 두 번, 여덟 가지면 세 번 물어야 한다. 네 가지 가운데 하나가 90% 확률이면 그것을 먼저 묻는 것으로 대부분 한 번에 끝나므로 평균 질문 수가 2 보다 작아진다. 엔트로피는 이 평균 질문 수의 하한이다.

확률 $p$ 인 사건이 일어났을 때의 정보량을 $-\log_2 p$ 로 정의한다. 확실한 사건의 정보량은 0 이고 드문 사건일수록 크다. 독립인 두 사건이 함께 일어났을 때의 정보량이 각각의 합이 되려면 확률의 곱을 합으로 바꿔야 하고, 그 함수는 로그뿐이다. 값 $a$ 를 확률 $p(a)$ 로 갖는 [확률변수](random-variables.md) $X$ 에 대해, 엔트로피는 이 정보량의 기댓값이다.

$$
H(X)=\mathbb{E}\big[-\log_2p(X)\big]=-\sum_{a}p(a)\log_2p(a)
$$

결과가 네 가지이고 확률이 같으면 $H(X)=4\cdot\frac14\cdot 2=2$ 로 질문 수와 같다.

# 정의

## 기본 정의

[유한 확률 공간](probability.md) 위에서 유한 집합 $A$ 에 값을 갖는 확률변수 $X$ 와 확률 $p(a)$ 에 대해

$$
H(X)=-\sum_{a\in A}p(a)\log_2p(a)
$$

를 $X$ 의 **엔트로피** 라 하고 단위를 비트(bit)라 한다. $p(a) = 0$ 인 항은 0 으로 두며 $x \log x \to 0$ 이므로 연속적 확장과 일치한다. 로그의 밑을 $e$ 로 바꾸면 단위가 nat 이 되고 값은 상수배만 달라진다. 개요의 동전에서 $p(\text{앞})=0.9$ 이면 $H=-0.9\log_2 0.9-0.1\log_2 0.1\approx 0.47$ 비트다.

두 값만 갖는 경우의 엔트로피를 **이진 엔트로피 함수(binary entropy function)** 라 한다.

$$
h(p)=-p\log_2p-(1-p)\log_2(1-p)
$$

$h(0)=h(1)=0$ , $h(1/2)=1$ 이고 $h(0.9)\approx 0.47$ 이다.

## 결합 엔트로피와 조건부 엔트로피

결합분포에 정의를 그대로 적용한 것을 **결합 엔트로피(joint entropy)** $H(X,Y)$ 라 하고, $Y=b$ 를 관측한 뒤 남은 불확실성을 $Y$ 의 분포로 평균한 것을 **조건부 엔트로피(conditional entropy)** 라 한다.

$$
H(X\mid Y)=\sum_bp(b)\thinspace H(X\mid Y=b)
$$

$H(X\mid Y=b)$ 는 조건부 분포 $p(\cdot\mid b)$ 의 엔트로피다. 공정한 동전 두 개의 결과 $X$, $Y$ 가 독립이면 $H(X,Y)=2$, $H(X\mid Y)=1$ 이고, $X=Y$ 이면 $H(X,Y)=1$, $H(X\mid Y)=0$ 이다.

# 성질

## 공리적 특징

연속성, [균등분포](uniform-distribution.md)에서의 단조성, 질문을 나눠 물어도 총량이 같다는 가법성을 요구하면 엔트로피의 식이 상수배를 제외하고 유일하게 결정된다. $h$ 는 $0$ 과 $1$ 사이에서 위로 볼록하다.

## 조건부 엔트로피의 국소값

특정한 $b$ 하나에서는 $H(X\mid Y=b)$ 가 $H(X)$ 보다 클 수 있고, $H(X\mid Y)\le H(X)$ 는 평균을 낸 뒤에 성립한다.

## 범위와 오목성

$$
0\le H(X)\le\log_2m\qquad(m=\vert A\vert)
$$

아래쪽 등호는 결과가 확실할 때, 위쪽 등호는 모든 결과가 같은 확률일 때 성립한다. $H$ 는 분포에 대해 오목하므로 두 분포를 섞으면 불확실성이 각각의 평균보다 작지 않고, 최대 엔트로피 원리가 잘 정의된 최적화 문제가 된다.

## 연쇄법칙

$$
H(X,Y)=H(Y)+H(X\mid Y)
$$

결합확률을 $p(a,b)=p(b)p(a\mid b)$ 로 쪼개고 로그를 합으로 바꾸면 나온다. $Y$ 를 알아내는 비용과 그 뒤 $X$ 를 알아내는 비용의 합이며, $n$ 개 변수로 확장하면 조건부 엔트로피의 합이 된다.

## 조건화의 효과

$$
H(X\mid Y)\le H(X)
$$

차이 $I(X;Y)=H(X)-H(X\mid Y)$ 가 상호정보량이고, 연쇄법칙과 결합하면 $I(X;Y)=H(X)+H(Y)-H(X,Y)$ 가 된다. 이 값은 결합분포와 주변분포 곱 사이의 [KL divergence](kl-divergence.md)(Kullback–Leibler)이므로 음이 아니다. 독립이면 $I=0$ 이고 $H(X,Y)=H(X)+H(Y)$ 다. $Y=X$ 이면 $H(X,Y)=H(X)$ 라 정보량이 두 배가 되지 않는다.

## 처리 부등식

$H(f(X)) \le H(X)$ 이고 $f$ 가 단사이면 등호다. 데이터를 가공해 없던 정보를 만들 수 없다는 진술이며 처리 부등식의 가장 단순한 형태다.

# 활용

- 평균 부호 길이는 $H(X)$ 보다 작아질 수 없고 $H(X)+1$ 보다 작게 만들 수 있다. 기호를 묶어 부호화하면 기호당 손해가 0 으로 가며, 자세한 내용은 [무손실 부호화 정리](source-coding.md)에서 다룬다.
- 의사결정 트리는 각 분기에서 조건부 엔트로피를 가장 많이 줄이는 질문을 고른다. 스무고개, 이진 탐색, 저울로 가짜 동전 찾기의 하한도 같은 방식으로 나온다. 답이 $m$ 가지이고 질문 하나가 최대 1 비트를 주면 최소 $\log_2 m$ 번 물어야 한다.
- 최대 엔트로피 원리는 주어진 제약을 만족하는 분포 중 가장 덜 단정적인 것을 고르라고 말하며 그 답이 지수족이다. 통계물리의 Gibbs 분포, 자연어 모형의 평가지표, 난수 생성기의 품질 측정이 같은 양을 쓴다.
- 엔트로피는 의미나 가치를 재지 않는다. 무작위 잡음의 엔트로피가 잘 쓰인 문장보다 크다. 무엇을 하나의 결과로 볼지와 어떤 확률모형을 쓸지가 먼저 정해져야 값이 정해진다. 연속확률변수에 정의를 그대로 옮긴 차분 엔트로피는 좌표변환에서 값이 바뀌고 음수도 될 수 있다.[^1]

[^1]: Claude E. Shannon, *A Mathematical Theory of Communication* (1948). 엔트로피의 공리적 도입과 무잡음 부호화 정리. https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf

# 연관 문서

## 선수지식

- [유한 확률 공간](probability.md)
- [정보이론 개관](information-theory-overview.md)

## 더 알아보기

### 부호화

- [KL divergence](kl-divergence.md)
- [무손실 부호화 정리](source-coding.md)

### 동역학계

- [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)
- [유한형 이동](shifts-of-finite-type.md)

### 계산과 무작위성

- [Kolmogorov 복잡도](kolmogorov-complexity.md)
- [무작위성 추출기](randomness-extractors.md)
- [엔트로피 불확정성 관계](entropic-uncertainty.md)

### 조합론

- [Shearer 보조정리](shearer-lemma.md)
- [Brègman 부등식](bregman-inequality.md)

### 학습

- [정보 지향 표집](information-directed-sampling.md)

### 통계

- [Rényi 엔트로피](renyi-entropy.md)
- [Hill 수](hill-numbers.md)

#information_theory #probability #computation
