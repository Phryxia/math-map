# 순열 검정

# 개요

**순열 검정(permutation test)** 은 관측값에 붙은 집단 이름표를 무작위로 바꿔 붙였을 때 검정통계량이 얼마나 크게 나오는지 세어서 p-값을 구하는 검정이다. 새 비료를 준 화분 세 개와 주지 않은 화분 세 개의 키를 재어 평균이 $4$ cm 다를 때, 이 차이가 비료 때문인지 화분을 나눈 우연 때문인지 묻는다. 순열 검정은 분포를 가정하지 않고, 여섯 화분에 이름표를 붙이는 모든 방법에서 평균 차이를 계산해 관측한 차이 이상이 나오는 비율을 p-값으로 쓴다.

# 직관

새 비료를 준 화분의 키가 $12, 14, 16$, 주지 않은 화분이 $9, 10, 11$ 이다. 평균은 $14$ 와 $10$ 이고 차이가 $4$ 다. [가설검정](hypothesis-testing.md)의 귀무가설은 "비료가 키에 아무 영향도 주지 않는다" 다.

귀무가설이 맞으면 여섯 화분의 키는 비료를 누가 받았든 똑같이 $9, 10, 11, 12, 14, 16$ 이었을 것이다. 달라지는 것은 어느 세 화분에 "새 비료" 이름표가 붙었는가뿐이다. 여섯 가운데 셋을 고르는 방법은 $\binom{6}{3}=20$ 가지이고, 화분을 무작위로 나눴다면 각각의 확률이 $1/20$ 이다.

20 가지 배치마다 평균 차이를 계산한다. 키의 합이 $72$ 이므로 "새 비료" 쪽의 합이 $S$ 이면 평균 차이는 $(2S-72)/3$ 이고, 차이가 $4$ 이상인 것은 $S\ge 42$ 인 배치다. 가장 큰 세 값의 합이 $12+14+16=42$ 이므로 그런 배치는 실제 배치 하나뿐이다.

귀무가설 아래에서 차이가 $4$ 이상 나올 확률은 $1/20=0.05$ 이고, 이것이 한쪽 p-값이다. 반대쪽으로 $-4$ 이하인 배치도 $9, 10, 11$ 을 고른 하나뿐이므로 양쪽 p-값은 $2/20=0.1$ 이다. 계산에 키의 분포가 정규분포라는 가정이 들어가지 않았다.

# 정의

## 순열 분포와 p-값

자료 $z=(z_1,\dots,z_n)$ 과 자료의 순서를 바꾸는 변환들의 군 $\mathcal G$ 가 있다. 귀무가설 $H_0$ 아래에서 $z$ 의 분포가 모든 $g\in\mathcal G$ 에 대해 $gz$ 의 분포와 같다고 가정한다. 이 성질을 $\mathcal G$ 에 대한 **교환가능성(exchangeability)** 이라 한다.

검정통계량 $T$ 를 정하면, $\lbrace T(gz):g\in\mathcal G\rbrace$ 의 값들이 이루는 분포를 **순열 분포(permutation distribution)** 라 한다. 다음 값을 **순열 p-값(permutation p-value)** 이라 한다.

$$
p(z)=\frac{\char35{}\lbrace g\in\mathcal G: T(gz)\ge T(z)\rbrace}{\char35{}\mathcal G}
$$

$p(z)\le\alpha$ 이면 귀무가설을 기각하는 검정이 **순열 검정** 이다. 직관 절은 $n=6$, $T$ 가 앞 세 값의 평균에서 뒤 세 값의 평균을 뺀 것이고, $\mathcal G$ 가 여섯 자리의 순열 $720$ 개다. 같은 세 값을 앞에 두는 순열은 $3!\cdot 3!=36$ 개씩 같은 $T$ 를 주므로 비율은 20 가지 배치로 센 $1/20$ 과 같다.

## 무작위 순열 판

$\char35{}\mathcal G$ 가 너무 크면 $\mathcal G$ 에서 독립으로 $g_1,\dots,g_B$ 를 고르게 뽑아 다음 값을 쓴다.

$$
\hat p=\frac{1+\char35{}\lbrace b: T(g_bz)\ge T(z)\rbrace}{1+B}
$$

분자와 분모의 $1$ 은 관측한 배치 자신을 센 것이다.

```javascript
function permutationPValue(x, y, statistic, B) {
  const z = x.concat(y)
  const observed = statistic(x, y)
  let count = 0
  for (let b = 0; b < B; b++) {
    const w = shuffle(z)                 // 이름표를 무작위로 바꿔 붙인다
    if (statistic(w.slice(0, x.length), w.slice(x.length)) >= observed) count++
  }
  return (1 + count) / (1 + B)
}
```

# 성질

## 크기의 정확성

$H_0$ 아래 $z$ 가 $\mathcal G$ 에 대해 교환가능하면, 모든 $n$, 모든 통계량 $T$, 모든 $\alpha\in(0,1)$ 에서 다음이 성립한다.

$$
P_{H_0}\bigl(p(z)\le\alpha\bigr)\le\alpha
$$

증명의 요지는 다음과 같다. $G$ 를 $\mathcal G$ 에서 고르게 뽑은 원소라 하면 교환가능성에서 $Gz$ 와 $z$ 의 분포가 같다. $\mathcal G$ 가 군이므로 $Gz$ 의 순열 분포는 $z$ 의 순열 분포와 같은 집합이다. $z$ 를 고정하면 $T(Gz)$ 는 그 집합에서 고르게 뽑은 값이어서, 위에서부터 센 순위가 비율 $\alpha$ 안에 들 확률이 $\alpha$ 이하다. 무작위 순열 판 $\hat p$ 도 관측 배치를 포함해 $B+1$ 개가 교환가능하므로 같은 부등식을 만족한다[^1].

## 무작위 배정과 날카로운 귀무가설

실험에서 처리를 무작위로 배정했으면 교환가능성을 따로 가정할 필요가 없다. 귀무가설을 "모든 개체에서 처리 여부와 관계없이 반응이 같다" 로 두면, 반응은 고정되고 무작위성은 배정에서만 오므로 순열 분포가 정확한 귀무분포다. 이 귀무가설을 날카로운 귀무가설(sharp null hypothesis)이라 하고, Fisher 가 무작위 배정의 근거로 이 논증을 썼다[^2].

## 다른 검정과의 관계

- [Wilcoxon 순위합 검정](wilcoxon-rank-sum-test.md)은 관측값을 순위로 바꾼 뒤의 순열 검정이다. 순위는 자료와 관계없이 $1,\dots,n$ 이므로 순열 분포를 미리 표로 만들어 둔다.
- [Fisher 정확 검정](fisher-exact-test.md)은 $2\times 2$ 표의 순열 검정이다. 이진 반응에 집단 이름표를 바꿔 붙이면 행과 열의 합이 고정되고, 순열 분포가 초기하분포다.
- 두 표본 평균 차이의 순열 분포는 표본이 클 때 두 표본 $t$ 검정의 귀무분포에 가까워진다. 정규 자료에서 순열 검정의 검정력은 [t 분포](t-distribution.md)를 쓰는 $t$ 검정의 검정력과 점근적으로 같다[^3].

## 교환가능성이 깨지는 경우

귀무가설이 "두 집단의 평균이 같다" 뿐이고 분산이 다르면 이름표를 바꿔 붙인 자료의 분포가 원래와 다르다. 이때 평균 차이를 통계량으로 쓴 순열 검정은 표본 크기가 달라질 때 크기가 $\alpha$ 를 벗어난다. 평균 차이를 표준오차로 나눈 통계량을 쓰면 표본이 클 때 크기가 $\alpha$ 로 수렴한다[^4].

# 활용

- 두 처리의 비교. 임상시험과 온라인 서비스의 A/B 시험(A/B test)에서 무작위 배정된 두 집단의 평균, 중앙값, 비율 차이를 분포 가정 없이 검정한다.
- 상관의 검정. 짝지은 자료 $(x_i,y_i)$ 에서 $y$ 만 섞어 [공분산](covariance.md)이나 상관계수의 순열 분포를 만들고, 독립이라는 귀무가설을 검정한다.
- 다중 검정. 변수 수천 개를 동시에 검정할 때 이름표를 한 번 섞을 때마다 모든 변수의 통계량 가운데 최댓값을 기록한다. 그 최댓값의 순열 분포로 기각 기준을 정하면 변수 사이의 상관을 반영한 채 하나라도 잘못 기각할 확률을 $\alpha$ 이하로 둔다. [거짓 발견률](false-discovery-rate.md)을 통제할 때도 귀무분포를 순열로 추정한다.
- 신경영상과 유전체. 복셀이나 유전자 위치마다 통계량을 계산하는 자료에서 정규성 가정을 피하려고 순열 분포를 쓴다.

[^1]: B. Phipson, G. K. Smyth, "Permutation P-values should never be zero: calculating exact P-values when permutations are randomly drawn", *Statistical Applications in Genetics and Molecular Biology* 9 (2010), Article 39.

[^2]: R. A. Fisher, *The Design of Experiments*, Oliver and Boyd, 1935.

[^3]: W. Hoeffding, "The large-sample power of tests based on permutations of observations", *The Annals of Mathematical Statistics* 23 (1952), 169–192.

[^4]: E. Chung, J. P. Romano, "Exact and asymptotically robust permutation tests", *The Annals of Statistics* 41 (2013), 484–507.

# 연관 문서

## 선수지식

- [가설검정](hypothesis-testing.md)

## 더 알아보기

- [등각 예측](conformal-prediction.md)

#statistics #probability #combinatorics
